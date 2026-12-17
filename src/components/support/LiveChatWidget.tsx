"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LoaderCircle, X } from "lucide-react";
import { ChatLogoIcon } from "@/components/chat/ChatLogoIcon";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { getTollFreeState } from "@/config/support-contact";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Tawk.to live chat, loaded on demand.
 *
 * Consent model
 * - Live chat has its own consent flag (`preferences.liveChat`), independent of the
 *   analytics, marketing and preferences cookie categories. Rejecting those never blocks
 *   chat, and accepting chat never enables them.
 * - The site's own launcher is always available. Nothing is requested from Tawk.to until
 *   the visitor either starts the chat from the launcher's privacy notice or has already
 *   allowed live chat (Accept all, or the Live Chat switch in cookie preferences).
 * - Switching live chat off disconnects the widget, clears the browser storage it created
 *   and reloads the page, since a loaded third-party script cannot be stopped in place.
 *
 * Lifecycle
 *   launcher click -> privacy notice -> consent saved -> Tawk_API configured ->
 *   embed script (next/script, lazyOnload, injected once) -> Tawk_API.onLoad ->
 *   Tawk_API.maximize(); from then on Tawk.to's own launcher replaces the site's.
 *
 * Automatic opening
 * - On desktop-width screens the chat opens by itself once per browser session, 5 seconds
 *   after Tawk.to reports that it has loaded. It never loads Tawk.to or grants consent: it
 *   only acts once the widget is already running. It is skipped on small screens, when the
 *   visitor has already opened the chat, and while a conversation is in progress.
 *
 * Layout
 * - Tawk.to has no supported launcher offset. Where something occupies the bottom edge on
 *   small screens (the cookie banner, or the mobile call bar once a toll-free number is
 *   live) Tawk.to's launcher stays hidden and the site's launcher, lifted clear of it,
 *   opens the chat through the Tawk.to API.
 *
 * Widget name, colours, greeting and the AI agent are configured in the Tawk.to dashboard;
 * the widget's frames are never styled or scripted from here.
 */

interface TawkApi {
  customStyle?: { zIndex?: number | string };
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
/** How long a visitor waits for the widget before the failure message is shown. */
const LOAD_TIMEOUT_MS = 20000;
const PANEL_ID = "hp-print-live-chat-panel";
const COOKIE_BANNER_SELECTOR = 'aside[aria-label="Cookie consent notice"]';

/** Delay between Tawk.to finishing loading and the chat opening by itself. */
const AUTO_OPEN_DELAY_MS = 5000;
/** Screens at least this wide get the automatic opening; phones and tablets stay minimized. */
const AUTO_OPEN_QUERY = "(min-width: 1024px)";
const AUTO_OPEN_SESSION_KEY = "hp-print-chat-auto-opened";

/** True once the embed script has been requested in this page load. */
let embedRequested = false;

const HAS_MOBILE_CALL_BAR = getTollFreeState().isActive;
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

/** True where the bottom edge is occupied on small screens and the site's launcher stands in. */
function usesSiteLauncher() {
  if (!window.matchMedia(MOBILE_QUERY).matches) return false;
  const { hasResponded, isModalOpen } = useConsentStore.getState();
  return HAS_MOBILE_CALL_BAR || (!hasResponded && !isModalOpen);
}

/** Hides the Tawk.to widget while the consent modal is open or the site's launcher stands in for it. */
function syncWidgetVisibility() {
  const api = window.Tawk_API;
  const isOpen = api?.isChatMaximized?.() ?? false;
  const hidden = useConsentStore.getState().isModalOpen || (usesSiteLauncher() && !isOpen);
  if (hidden) {
    api?.hideWidget?.();
  } else {
    api?.showWidget?.();
  }
}

function openTawkChat() {
  window.Tawk_API?.showWidget?.();
  window.Tawk_API?.maximize?.();
}

let autoOpenTimer: number | undefined;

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

/** Opens the chat once per session on desktop, a short while after Tawk.to has loaded. */
function scheduleAutoOpen() {
  if (autoOpenTimer !== undefined || hasAutoOpenedThisSession()) return;
  if (!window.matchMedia(AUTO_OPEN_QUERY).matches) return;

  autoOpenTimer = window.setTimeout(() => {
    autoOpenTimer = undefined;
    const api = window.Tawk_API;
    const isBlocked =
      hasAutoOpenedThisSession() ||
      !window.matchMedia(AUTO_OPEN_QUERY).matches ||
      useConsentStore.getState().isModalOpen ||
      !useConsentStore.getState().preferences.liveChat ||
      (api?.isChatMaximized?.() ?? false) ||
      (api?.isChatOngoing?.() ?? false);
    markChatOpenedThisSession();
    if (!isBlocked) api?.maximize?.();
  }, AUTO_OPEN_DELAY_MS);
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

type Panel = "closed" | "notice" | "error";

export function LiveChatWidget() {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const hasResponded = useConsentStore((s) => s.hasResponded);
  const hasChatConsent = useConsentStore((s) => s.preferences.liveChat);
  const isConsentModalOpen = useConsentStore((s) => s.isModalOpen);
  const grantLiveChat = useConsentStore((s) => s.grantLiveChat);

  const [isLoaded, setIsLoaded] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  const [panel, setPanel] = useState<Panel>("closed");
  const [bannerLift, setBannerLift] = useState(0);

  const openWhenReadyRef = useRef(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelBodyRef = useRef<HTMLDivElement>(null);

  const isEnabled = IS_CONFIGURED && hydrated && hasChatConsent;
  const isBannerVisible = !hasResponded && !isConsentModalOpen;
  const isBottomEdgeTaken = isMobile && (HAS_MOBILE_CALL_BAR || isBannerVisible);

  const handleLoadFailure = useCallback(() => {
    openWhenReadyRef.current = false;
    setHasLoadFailed(true);
    setIsStarting(false);
    setPanel("error");
  }, []);

  // Runs before next/script schedules the download: Tawk.to reads these values only once.
  useLayoutEffect(() => {
    if (!isEnabled || embedRequested) return;
    embedRequested = true;

    const api: TawkApi = window.Tawk_API ?? {};
    api.customStyle = { zIndex: WIDGET_Z_INDEX };
    api.onLoad = () => {
      setIsLoaded(true);
      setIsStarting(false);
      if (openWhenReadyRef.current) {
        openWhenReadyRef.current = false;
        markChatOpenedThisSession();
        openTawkChat();
      } else {
        syncWidgetVisibility();
        scheduleAutoOpen();
      }
    };
    api.onChatMaximized = () => {
      // Opened by the visitor before the timer fired: the automatic opening is no longer needed.
      markChatOpenedThisSession();
      setIsChatOpen(true);
    };
    api.onChatMinimized = () => {
      setIsChatOpen(false);
      syncWidgetVisibility();
    };
    window.Tawk_API = api;
    window.Tawk_LoadStart = new Date();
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

  // Keeps Tawk.to's own launcher out of the way of the consent modal, cookie banner and call bar.
  useEffect(() => {
    if (!isEnabled) return;
    syncWidgetVisibility();
  }, [isEnabled, isConsentModalOpen, isBottomEdgeTaken]);

  // A visitor who asked for the chat is told when the widget does not arrive.
  useEffect(() => {
    if (!isStarting) return;
    const timer = window.setTimeout(handleLoadFailure, LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [isStarting, handleLoadFailure]);

  // On small screens the launcher is lifted clear of the cookie banner while it is showing.
  useEffect(() => {
    if (!isMobile || !isBannerVisible) return;
    let frame = 0;
    let attempts = 0;
    let observer: ResizeObserver | null = null;

    function attach() {
      const banner = document.querySelector<HTMLElement>(COOKIE_BANNER_SELECTOR);
      if (!banner) {
        attempts += 1;
        if (attempts < 60) frame = window.requestAnimationFrame(attach);
        return;
      }
      observer = new ResizeObserver(() => setBannerLift(banner.offsetHeight + 12));
      observer.observe(banner);
    }
    attach();

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [isMobile, isBannerVisible]);

  useEffect(() => {
    if (panel === "closed") return;
    panelBodyRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
  }, [panel]);

  const closePanel = useCallback(() => {
    setPanel("closed");
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (panel === "closed") return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closePanel();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [panel, closePanel]);

  function handleLauncherClick() {
    if (isStarting) return;
    if (isLoaded) {
      openTawkChat();
      return;
    }
    if (hasLoadFailed) {
      setPanel(panel === "error" ? "closed" : "error");
      return;
    }
    if (hasChatConsent) {
      // Already allowed: the script is on its way, open the chat as soon as it is ready.
      openWhenReadyRef.current = true;
      setIsStarting(true);
      return;
    }
    setPanel(panel === "notice" ? "closed" : "notice");
  }

  function handleStartChat() {
    openWhenReadyRef.current = true;
    setIsStarting(true);
    setPanel("closed");
    grantLiveChat();
  }

  if (!IS_CONFIGURED || !hydrated) {
    return null;
  }

  const showSiteLauncher = !isConsentModalOpen && !isChatOpen && (!isLoaded || isBottomEdgeTaken);
  const lift = isMobile && isBannerVisible ? bannerLift : 0;
  const isPanelOpen = panel !== "closed";

  return (
    <>
      {isEnabled && (
        <Script
          id="tawk-to-embed"
          src={EMBED_SRC}
          strategy="lazyOnload"
          crossOrigin="anonymous"
          onError={handleLoadFailure}
        />
      )}

      {showSiteLauncher && (
        <div
          style={{ "--chat-launcher-lift": `${lift}px` } as React.CSSProperties}
          className="fixed right-4 md:right-6 bottom-[calc(1rem+var(--mobile-call-bar-offset,0px)+var(--chat-launcher-lift,0px))] md:bottom-6 z-40 flex flex-col items-end"
        >
          <AnimatePresence>
            {isPanelOpen && (
              <motion.section
                id={PANEL_ID}
                role="dialog"
                aria-labelledby={`${PANEL_ID}-title`}
                initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                className="mb-3 w-[calc(100vw-2rem)] sm:w-[368px] bg-white border border-[#E2E6E9] rounded-[12px] shadow-[0_16px_44px_rgba(24,35,45,0.14)] overflow-hidden flex flex-col max-h-[calc(100dvh-6.5rem-var(--chat-launcher-lift,0px))]"
              >
                <div className="px-4 py-3.5 border-b border-[#E2E6E9] flex items-center justify-between gap-3">
                  <h2
                    id={`${PANEL_ID}-title`}
                    className="font-[family-name:var(--font-manrope)] text-[14.5px] font-semibold tracking-[-0.015em] text-[#18232D]"
                  >
                    {panel === "error" ? "Chat Unavailable" : `${siteConfig.brandName} Support Chat`}
                  </h2>
                  <button
                    type="button"
                    onClick={closePanel}
                    aria-label="Close"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-[6px] text-[#64748B] hover:text-[#18232D] hover:bg-[#F4F6F8] transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {panel === "notice" ? (
                  <div ref={panelBodyRef} className="px-4 py-4 space-y-3 overflow-y-auto">
                    <p className="text-[13px] text-[#18232D] leading-relaxed">
                      Chat is provided by Tawk.to, a third-party service, and replies may come from
                      an automated AI assistant. Starting the chat connects your browser to Tawk.to,
                      which sets its own cookies and receives your IP address, browser details, the
                      pages you view and your messages.
                    </p>
                    <p className="text-[12.5px] text-[#64748B] leading-relaxed">
                      This is separate from analytics and marketing cookies, which stay as you set
                      them. You can switch chat off again under Manage Cookie Preferences. See our{" "}
                      <Link href="/privacy-policy" className="text-[#315D7D] underline underline-offset-2">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                    <p className="text-[12.5px] text-[#64748B] leading-relaxed">
                      {siteConfig.brandName} is an independent printer support provider, not HP Inc.
                      support. Never share passwords, OTPs, payment details or remote access
                      credentials in chat.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Button variant="primary" size="sm" onClick={handleStartChat}>
                        Start chat
                      </Button>
                      <Button variant="secondary" size="sm" onClick={closePanel}>
                        Not now
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div ref={panelBodyRef} className="px-4 py-4 space-y-3 overflow-y-auto" role="alert">
                    <p className="text-[13px] text-[#18232D] leading-relaxed">
                      The chat could not be loaded. Check your connection and any content blocker,
                      then try again.
                    </p>
                    <p className="text-[12.5px] text-[#64748B] leading-relaxed">
                      You can also describe the problem using the{" "}
                      <Link
                        href="/support-request"
                        onClick={() => setPanel("closed")}
                        className="text-[#315D7D] underline underline-offset-2"
                      >
                        support request form
                      </Link>
                      .
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Button variant="primary" size="sm" onClick={() => window.location.reload()}>
                        Reload and try again
                      </Button>
                    </div>
                  </div>
                )}
              </motion.section>
            )}
          </AnimatePresence>

          <button
            ref={launcherRef}
            type="button"
            onClick={handleLauncherClick}
            aria-disabled={isStarting}
            aria-busy={isStarting}
            aria-expanded={isLoaded ? undefined : isPanelOpen}
            aria-controls={isPanelOpen ? PANEL_ID : undefined}
            aria-label={
              isStarting
                ? `Loading ${siteConfig.brandName} support chat`
                : `Open ${siteConfig.brandName} support chat`
            }
            className="w-13 h-13 rounded-full bg-[#18232D] hover:bg-[#253341] text-white shadow-[0_8px_24px_rgba(24,35,45,0.22)] inline-flex items-center justify-center transition-[background-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.95] cursor-pointer aria-disabled:cursor-progress"
          >
            {isStarting ? (
              <LoaderCircle className="w-6 h-6 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            ) : isPanelOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <ChatLogoIcon className="w-6 h-6" />
            )}
          </button>
          <span className="sr-only" role="status">
            {isStarting ? "Loading chat" : ""}
          </span>
        </div>
      )}
    </>
  );
}
