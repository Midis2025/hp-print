"use client";

import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";

/**
 * Tawk.to live chat. This component renders no interface of its own: the only chat
 * launcher and chat window on the site are the ones Tawk.to draws.
 *
 * Consent model
 * - Live chat has its own consent flag (`preferences.liveChat`), independent of the
 *   analytics, marketing and preferences cookie categories.
 * - Nothing is requested from Tawk.to until the visitor has allowed live chat (Accept all,
 *   or the Live Chat switch in cookie preferences). Until then, and while the script is
 *   loading, and if it fails to load, nothing is shown in the chat area.
 * - Switching live chat off disconnects the widget, clears the browser storage it created
 *   and reloads the page, since a loaded third-party script cannot be stopped in place.
 *
 * Lifecycle
 *   consent saved -> Tawk_API callbacks registered -> embed script (next/script, lazyOnload,
 *   injected once) -> Tawk_API.onLoad -> Tawk.to's own launcher appears -> automatic opening.
 *
 * Automatic opening
 * - On desktop-width screens the chat opens by itself once per browser session, 2 seconds
 *   after Tawk.to reports that it has loaded, through Tawk_API.maximize(). It never loads
 *   Tawk.to or grants consent: it only acts once the widget is already running. It is skipped
 *   on small screens and once the visitor has opened the chat. While the cookie preferences
 *   modal is open it waits, and runs when the modal closes. After it has run, a chat the
 *   visitor closes stays closed for the rest of the session.
 *
 * Layout
 * - Tawk.to's launcher is hidden while the cookie preferences modal is open and, on small
 *   screens, while the cookie banner occupies the bottom edge. It returns once they close.
 *
 * Widget name, colours, greeting and the AI agent are configured in the Tawk.to dashboard;
 * the widget's frames are never styled or scripted from here.
 */

interface TawkApi {
  customStyle?: { zIndex?: number | string };
  /** Set by Tawk.to itself once the widget has finished loading. */
  onLoaded?: boolean;
  onLoad?: () => void;
  onChatMaximized?: () => void;
  onChatMinimized?: () => void;
  hideWidget?: () => void;
  showWidget?: () => void;
  maximize?: () => void;
  isChatMaximized?: () => boolean;
  isChatOngoing?: () => boolean;
  shutdown?: () => void;
}

declare global {
  interface Window {
    Tawk_API?: TawkApi;
    Tawk_LoadStart?: Date;
  }
}

const PROPERTY_ID = (process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID ?? "").trim();
const WIDGET_ID = (process.env.NEXT_PUBLIC_TAWK_WIDGET_ID ?? "").trim();
const IS_CONFIGURED = /^[a-f0-9]{24}$/i.test(PROPERTY_ID) && /^[a-z0-9]{1,40}$/i.test(WIDGET_ID);
const EMBED_SRC = `https://embed.tawk.to/${PROPERTY_ID}/${WIDGET_ID}`;

/** Same layer as the site's other floating elements, below its modals and drawers. */
const WIDGET_Z_INDEX = 40;

/** Delay between Tawk.to finishing loading and the chat opening by itself. */
const AUTO_OPEN_DELAY_MS = 2000;
/** Screens at least this wide get the automatic opening; phones and tablets stay minimized. */
const AUTO_OPEN_QUERY = "(min-width: 1024px)";
const AUTO_OPEN_SESSION_KEY = "hp-print-chat-auto-opened";

/** True once the embed script has been requested in this page load. */
let embedRequested = false;

const MOBILE_QUERY = "(max-width: 767px)";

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

/** Hides the Tawk.to widget while the consent modal or, on small screens, the cookie banner is showing. */
function syncWidgetVisibility() {
  const api = window.Tawk_API;
  const isOpen = api?.isChatMaximized?.() ?? false;
  const hidden = useConsentStore.getState().isModalOpen || (isMobileBannerShowing() && !isOpen);
  if (hidden) {
    api?.hideWidget?.();
  } else {
    api?.showWidget?.();
  }
}

let autoOpenTimer: number | undefined;
/** True once Tawk.to has reported that the widget is running. */
let isWidgetLoaded = false;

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
 * Opens the full chat panel once per session on desktop, a short while after Tawk.to has
 * loaded. The session is only marked as done when the panel is open, so an attempt that
 * had to be skipped (cookie preferences modal open) is made again when it is called next.
 */
function scheduleAutoOpen() {
  if (!isWidgetLoaded || autoOpenTimer !== undefined || hasAutoOpenedThisSession()) return;
  if (!window.matchMedia(AUTO_OPEN_QUERY).matches) return;

  autoOpenTimer = window.setTimeout(() => {
    autoOpenTimer = undefined;
    const api = window.Tawk_API;
    const { isModalOpen, preferences } = useConsentStore.getState();
    if (hasAutoOpenedThisSession() || !preferences.liveChat || isModalOpen) return;
    if (!window.matchMedia(AUTO_OPEN_QUERY).matches || !api?.maximize) return;

    if (!(api.isChatMaximized?.() ?? false)) {
      api.showWidget?.();
      api.maximize();
    }
    markChatOpenedThisSession();
  }, AUTO_OPEN_DELAY_MS);
}

function handleWidgetLoaded() {
  isWidgetLoaded = true;
  syncWidgetVisibility();
  scheduleAutoOpen();
}

/** Runs a callback that was already set on Tawk_API before this component's own. */
function chain(previous: (() => void) | undefined, next: () => void) {
  if (!previous) return next;
  return () => {
    try {
      previous();
    } finally {
      next();
    }
  };
}

function isTawkStorageKey(name: string) {
  const key = name.toLowerCase();
  return (
    key.startsWith("twk_") || key.startsWith("tawk") || key.startsWith("__tawk") || key === "previousnav"
  );
}

/** Removes the first-party cookies and storage entries created by the Tawk.to widget. */
function clearTawkBrowserData() {
  const hostParts = window.location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < hostParts.length - 1; i += 1) {
    domains.push(`; domain=.${hostParts.slice(i).join(".")}`);
  }
  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=")[0]?.trim();
    if (!name || !isTawkStorageKey(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      for (const key of Object.keys(storage)) {
        if (isTawkStorageKey(key)) storage.removeItem(key);
      }
    } catch {
      // Storage can be unavailable in restricted browsing modes.
    }
  }
}

export function LiveChatWidget() {
  const hydrated = useHydrated();
  const isMobile = useIsMobile();
  const hasResponded = useConsentStore((s) => s.hasResponded);
  const hasChatConsent = useConsentStore((s) => s.preferences.liveChat);
  const isConsentModalOpen = useConsentStore((s) => s.isModalOpen);

  // A widget that is somehow already running is reused: the embed script is not injected again.
  const [wasAlreadyRunning] = useState(
    () => typeof window !== "undefined" && window.Tawk_API?.onLoaded === true
  );

  const isEnabled = IS_CONFIGURED && hydrated && hasChatConsent;
  const isBannerOnBottomEdge = isMobile && !hasResponded && !isConsentModalOpen;

  // Runs before next/script schedules the download, so onLoad is registered before the embed
  // script exists. Tawk.to reads these values only once.
  useLayoutEffect(() => {
    if (!isEnabled || embedRequested) return;
    embedRequested = true;

    const api: TawkApi = window.Tawk_API ?? {};
    api.customStyle = { zIndex: WIDGET_Z_INDEX };
    api.onLoad = chain(api.onLoad, handleWidgetLoaded);
    // Opened by the visitor before the timer fired: the automatic opening is no longer needed.
    api.onChatMaximized = chain(api.onChatMaximized, markChatOpenedThisSession);
    api.onChatMinimized = chain(api.onChatMinimized, syncWidgetVisibility);
    window.Tawk_API = api;
    window.Tawk_LoadStart = window.Tawk_LoadStart ?? new Date();
    // Already initialized: onLoad will not fire again, so continue from here.
    if (api.onLoaded === true) handleWidgetLoaded();
  }, [isEnabled]);

  // Chat consent withdrawn (or never given): make sure nothing from Tawk.to stays behind.
  useEffect(() => {
    if (!hydrated || isEnabled) return;
    if (embedRequested) {
      window.clearTimeout(autoOpenTimer);
      window.Tawk_API?.hideWidget?.();
      window.Tawk_API?.shutdown?.();
      clearTawkBrowserData();
      window.location.reload();
      return;
    }
    clearTawkBrowserData();
  }, [hydrated, isEnabled]);

  // Keeps Tawk.to's launcher out of the way of the consent modal and the mobile cookie banner,
  // and makes an automatic opening that waited for the modal once it has closed.
  useEffect(() => {
    if (!isEnabled) return;
    syncWidgetVisibility();
    if (!isConsentModalOpen) scheduleAutoOpen();
  }, [isEnabled, isConsentModalOpen, isBannerOnBottomEdge]);

  if (!isEnabled || wasAlreadyRunning) {
    return null;
  }

  return <Script id="tawk-to-embed" src={EMBED_SRC} strategy="lazyOnload" crossOrigin="anonymous" />;
}
