"use client";

import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";

/**
 * Text (text.com, formerly LiveChat) chat widget. This component renders no interface of its
 * own: the only chat launcher and chat window on the site are the ones the Text widget draws.
 *
 * Integration
 * - Follows the official Text snippet: `window.__lc` carries the organization ID, integration
 *   name and product name, `window.LiveChatWidget` is the snippet's command queue, and the
 *   widget itself is https://cdn.livechatinc.com/tracking.js. The queue is installed here
 *   before the script is requested, so calls made early are replayed once the widget loads.
 *   The script tag is injected by next/script, which never adds the same script twice.
 *
 * Consent model
 * - Live chat has its own consent flag (`preferences.liveChat`), independent of the
 *   analytics, marketing and preferences cookie categories.
 * - Nothing is requested from Text until the visitor has allowed live chat (Accept all, or the
 *   Live Chat switch in cookie preferences). Until then, while the script is loading, and if
 *   it fails to load, nothing is shown in the chat area.
 * - Switching live chat off destroys the widget and reloads the page, since a loaded
 *   third-party script cannot be stopped in place. The widget keeps its cookies and storage
 *   under Text's own domains (livechatinc.com), which this site cannot read or delete.
 *
 * Automatic opening
 * - On desktop-width screens the chat panel opens by itself once per browser session, a
 *   short while after the widget reports `ready`, through LiveChatWidget.call("maximize").
 *   It never loads the widget or grants consent. It is skipped on small screens and once the
 *   visitor has opened the chat. While the cookie preferences modal is open it waits, and
 *   runs when the modal closes. After it has run, a chat the visitor closes stays closed.
 *
 * Layout
 * - The widget is hidden while the cookie preferences modal is open and, on small screens,
 *   while the cookie banner occupies the bottom edge. It returns, minimized, once they close.
 *
 * Widget name, colours, greeting and the AI agent are configured in the Text dashboard; the
 * widget's frames are never styled or scripted from here.
 */

type WidgetVisibility = "maximized" | "minimized" | "hidden";

interface WidgetState {
  availability: "online" | "offline";
  visibility: WidgetVisibility;
}

type WidgetCallback = (payload: never) => void;

/** The command queue defined by the official snippet (version 2.0). */
interface LiveChatWidgetApi {
  _q: unknown[][];
  _h: ((...args: unknown[]) => unknown) | null;
  _v: string;
  on: (event: string, callback: WidgetCallback) => void;
  once: (event: string, callback: WidgetCallback) => void;
  off: (event: string, callback: WidgetCallback) => void;
  get: (name: string) => unknown;
  call: (method: string, data?: unknown) => void;
  init: () => void;
}

interface LiveChatConfig {
  organizationId?: string;
  integration_name?: string;
  product_name?: string;
  asyncInit?: boolean;
}

declare global {
  interface Window {
    __lc?: LiveChatConfig;
    LiveChatWidget?: LiveChatWidgetApi;
  }
}

const ORGANIZATION_ID = (process.env.NEXT_PUBLIC_LIVECHAT_ORGANIZATION_ID ?? "").trim();
const IS_CONFIGURED =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(ORGANIZATION_ID);
const WIDGET_SRC = "https://cdn.livechatinc.com/tracking.js";
const NOSCRIPT_CHAT_URL = `https://www.text.com/chat-with-ai-agent/${ORGANIZATION_ID}/`;

/** Delay between the widget reporting ready and the chat panel opening by itself. */
const AUTO_OPEN_DELAY_MS = 2500;
/** Screens at least this wide get the automatic opening; phones and tablets stay minimized. */
const AUTO_OPEN_QUERY = "(min-width: 1024px)";
const AUTO_OPEN_SESSION_KEY = "hp-print-chat-auto-opened";

const MOBILE_QUERY = "(max-width: 767px)";

/** True once the widget has been set up in this page load. */
let isInitialized = false;
/** True once the widget has reported that it is ready. */
let isWidgetReady = false;
/** Last visibility the widget reported. */
let widgetVisibility: WidgetVisibility | null = null;
/** True while the widget is hidden by this component (not by the visitor or the dashboard). */
let isHiddenBySite = false;
let autoOpenTimer: number | undefined;

/**
 * The official snippet's queue, statement for statement. Commands are stored in `_q` until
 * tracking.js takes over by setting `_h`.
 */
function installWidgetQueue(): LiveChatWidgetApi {
  if (window.LiveChatWidget) return window.LiveChatWidget;

  function dispatch(args: unknown[]) {
    return api._h ? api._h.apply(null, args) : api._q.push(args);
  }

  const api: LiveChatWidgetApi = {
    _q: [],
    _h: null,
    _v: "2.0",
    on: (...args) => {
      dispatch(["on", args]);
    },
    once: (...args) => {
      dispatch(["once", args]);
    },
    off: (...args) => {
      dispatch(["off", args]);
    },
    get: (...args) => {
      if (!api._h) throw new Error("[LiveChatWidget] You can't use getters before load.");
      return dispatch(["get", args]);
    },
    call: (...args) => {
      dispatch(["call", args]);
    },
    init: () => {
      // next/script requests tracking.js; this only covers a caller that asks for it directly.
      if (document.querySelector(`script[src="${WIDGET_SRC}"]`)) return;
      const script = document.createElement("script");
      script.async = true;
      script.type = "text/javascript";
      script.src = WIDGET_SRC;
      document.head.appendChild(script);
    },
  };

  window.LiveChatWidget = api;
  return api;
}

function subscribeToMobileQuery(onChange: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useIsMobile() {
  return useSyncExternalStore(
    subscribeToMobileQuery,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false
  );
}

/** True on small screens while the cookie banner occupies the bottom edge. */
function isMobileBannerShowing() {
  if (!window.matchMedia(MOBILE_QUERY).matches) return false;
  const { hasResponded, isModalOpen } = useConsentStore.getState();
  return !hasResponded && !isModalOpen;
}

/** Hides the widget while the consent modal or, on small screens, the cookie banner is showing. */
function syncWidgetVisibility() {
  if (!isWidgetReady) return;
  const api = window.LiveChatWidget;
  const isOpen = widgetVisibility === "maximized";
  const shouldHide =
    useConsentStore.getState().isModalOpen || (isMobileBannerShowing() && !isOpen);

  if (shouldHide && widgetVisibility !== "hidden") {
    isHiddenBySite = true;
    api?.call("hide");
  } else if (!shouldHide && isHiddenBySite) {
    isHiddenBySite = false;
    // A hidden widget is shown again with "minimize" (or "maximize").
    if (widgetVisibility === "hidden") api?.call("minimize");
  }
}

function hasAutoOpenedThisSession() {
  try {
    return window.sessionStorage.getItem(AUTO_OPEN_SESSION_KEY) === "1";
  } catch {
    // Without session storage the opening cannot be limited to once, so it is skipped.
    return true;
  }
}

/** Records that the chat has been opened in this session, by the timer or by the visitor. */
function markChatOpenedThisSession() {
  window.clearTimeout(autoOpenTimer);
  autoOpenTimer = undefined;
  try {
    window.sessionStorage.setItem(AUTO_OPEN_SESSION_KEY, "1");
  } catch {
    // Nothing to record in restricted browsing modes.
  }
}

/**
 * Opens the chat panel once per session on desktop, a short while after the widget is ready.
 * The session is only marked as done when the panel is open, so an attempt that had to be
 * skipped (cookie preferences modal open) is made again when this is called next.
 */
function scheduleAutoOpen() {
  if (!isWidgetReady || autoOpenTimer !== undefined || hasAutoOpenedThisSession()) return;
  if (!window.matchMedia(AUTO_OPEN_QUERY).matches) return;

  autoOpenTimer = window.setTimeout(() => {
    autoOpenTimer = undefined;
    const api = window.LiveChatWidget;
    const { isModalOpen, preferences } = useConsentStore.getState();
    if (hasAutoOpenedThisSession() || !preferences.liveChat || isModalOpen) return;
    if (!window.matchMedia(AUTO_OPEN_QUERY).matches || !api) return;

    if (widgetVisibility !== "maximized") api.call("maximize");
    markChatOpenedThisSession();
  }, AUTO_OPEN_DELAY_MS);
}

function handleWidgetReady({ state }: { state: WidgetState }) {
  isWidgetReady = true;
  widgetVisibility = state.visibility;
  // Already open (restored by the widget itself): nothing left to open automatically.
  if (state.visibility === "maximized") markChatOpenedThisSession();
  syncWidgetVisibility();
  scheduleAutoOpen();
}

function handleVisibilityChanged({ visibility }: { visibility: WidgetVisibility }) {
  widgetVisibility = visibility;
  if (visibility === "maximized") {
    // Opened by the visitor before the timer fired: the automatic opening is no longer needed.
    isHiddenBySite = false;
    markChatOpenedThisSession();
  } else if (visibility === "minimized") {
    syncWidgetVisibility();
  }
}

/** Sets the official configuration and queue, and subscribes to the widget's events. */
function initializeWidget() {
  if (isInitialized) return;
  isInitialized = true;

  window.__lc = window.__lc || {};
  window.__lc.organizationId = ORGANIZATION_ID;
  window.__lc.integration_name = "manual_onboarding";
  window.__lc.product_name = "text";

  const api = installWidgetQueue();
  api.on("ready", handleWidgetReady as WidgetCallback);
  api.on("visibility_changed", handleVisibilityChanged as WidgetCallback);
}

/** Removes the widget and this component's listeners and timers. */
function shutDownWidget() {
  window.clearTimeout(autoOpenTimer);
  autoOpenTimer = undefined;
  const api = window.LiveChatWidget;
  api?.off("ready", handleWidgetReady as WidgetCallback);
  api?.off("visibility_changed", handleVisibilityChanged as WidgetCallback);
  api?.call("destroy");
}

export function LiveChatWidget() {
  const hydrated = useHydrated();
  const isMobile = useIsMobile();
  const hasResponded = useConsentStore((s) => s.hasResponded);
  const hasChatConsent = useConsentStore((s) => s.preferences.liveChat);
  const isConsentModalOpen = useConsentStore((s) => s.isModalOpen);

  const isEnabled = IS_CONFIGURED && hydrated && hasChatConsent;
  const isBannerOnBottomEdge = isMobile && !hasResponded && !isConsentModalOpen;

  // Runs before next/script schedules the download, so the queue and the ready listener
  // exist before tracking.js does.
  useLayoutEffect(() => {
    if (isEnabled) initializeWidget();
  }, [isEnabled]);

  // Chat consent withdrawn after the widget was set up: remove it and start from a clean page.
  useEffect(() => {
    if (!hydrated || isEnabled || !isInitialized) return;
    shutDownWidget();
    window.location.reload();
  }, [hydrated, isEnabled]);

  // Keeps the widget out of the way of the consent modal and the mobile cookie banner, and
  // makes an automatic opening that waited for the modal once it has closed.
  useEffect(() => {
    if (!isEnabled) return;
    syncWidgetVisibility();
    if (!isConsentModalOpen) scheduleAutoOpen();
  }, [isEnabled, isConsentModalOpen, isBannerOnBottomEdge]);

  if (!IS_CONFIGURED) {
    return null;
  }

  return (
    <>
      {/* Official fallback for browsers without JavaScript: a plain link, nothing is loaded. */}
      <noscript>
        <a href={NOSCRIPT_CHAT_URL} rel="nofollow">
          Chat with AI Agent
        </a>
        , powered by{" "}
        <a href="https://www.text.com/" rel="noopener nofollow" target="_blank">
          Text
        </a>
      </noscript>
      {isEnabled && <Script id="text-chat-widget" src={WIDGET_SRC} strategy="lazyOnload" />}
    </>
  );
}
