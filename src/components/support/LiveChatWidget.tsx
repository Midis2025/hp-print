"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Script from "next/script";
import { LiveChatWidget as SupportGuideWidget } from "@/components/chat/LiveChatWidget";
import { ChatLogoIcon } from "@/components/chat/ChatLogoIcon";
import { getTollFreeState } from "@/config/support-contact";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";

/**
 * Tawk.to live chat (free, human-operated widget).
 *
 * - Reads the property and widget ids from NEXT_PUBLIC_TAWK_PROPERTY_ID and
 *   NEXT_PUBLIC_TAWK_WIDGET_ID; nothing is requested from Tawk.to when either is missing.
 * - Loads the official embed script only after the visitor has enabled the optional
 *   "Preferences" cookie category, because the widget sets its own cookies and shares
 *   visit details with Tawk.to.
 * - When consent is withdrawn it disconnects the widget, clears the browser storage the
 *   widget created and reloads the page, since a loaded third-party script cannot be
 *   reliably stopped in place.
 * - Tawk.to offers no supported way to offset its launcher, so once the mobile call bar is
 *   live the Tawk.to launcher is hidden on small screens and the site's own launcher button,
 *   which sits above the bar, opens the chat through the Tawk.to API instead.
 * - Until Tawk.to is active, the site's built-in support guide launcher is shown instead,
 *   so only one chat launcher ever occupies the bottom-right corner.
 *
 * Colours, widget name, greeting texts and behaviour are set in the Tawk.to dashboard;
 * the widget's cross-origin frames are never styled or scripted from here.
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

/** True once the embed script has been requested in this page load. */
let embedRequested = false;

const HAS_MOBILE_CALL_BAR = getTollFreeState().isActive;
const MOBILE_QUERY = "(max-width: 767px)";

/** True where the mobile call bar occupies the bottom edge and the site's launcher is used. */
function usesSiteLauncher() {
  return HAS_MOBILE_CALL_BAR && window.matchMedia(MOBILE_QUERY).matches;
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
  const [isLoaded, setIsLoaded] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const hydrated = useHydrated();
  const hasResponded = useConsentStore((s) => s.hasResponded);
  const hasChatConsent = useConsentStore((s) => s.preferences.preferences);
  const isConsentModalOpen = useConsentStore((s) => s.isModalOpen);

  const isEnabled = IS_CONFIGURED && hydrated && hasResponded && hasChatConsent;

  // Runs before next/script schedules the download: Tawk.to reads these values only once.
  useLayoutEffect(() => {
    if (!isEnabled || embedRequested) return;
    embedRequested = true;

    const api: TawkApi = window.Tawk_API ?? {};
    api.customStyle = { zIndex: WIDGET_Z_INDEX };
    api.onLoad = () => {
      syncWidgetVisibility();
      setIsLoaded(true);
    };
    api.onChatMaximized = () => setIsChatOpen(true);
    api.onChatMinimized = () => {
      setIsChatOpen(false);
      syncWidgetVisibility();
    };
    window.Tawk_API = api;
    window.Tawk_LoadStart = new Date();
  }, [isEnabled]);

  // Consent withdrawn (or never given): make sure nothing from Tawk.to stays behind.
  useEffect(() => {
    if (!hydrated || isEnabled) return;
    if (embedRequested) {
      window.Tawk_API?.hideWidget?.();
      window.Tawk_API?.shutdown?.();
      clearTawkBrowserData();
      window.location.reload();
      return;
    }
    clearTawkBrowserData();
  }, [hydrated, isEnabled]);

  // The widget steps aside while the cookie preferences modal is open.
  useEffect(() => {
    if (!isEnabled) return;
    syncWidgetVisibility();
    if (!HAS_MOBILE_CALL_BAR) return;
    const media = window.matchMedia(MOBILE_QUERY);
    media.addEventListener("change", syncWidgetVisibility);
    return () => media.removeEventListener("change", syncWidgetVisibility);
  }, [isEnabled, isConsentModalOpen]);

  function openChat() {
    window.Tawk_API?.showWidget?.();
    window.Tawk_API?.maximize?.();
  }

  if (!isEnabled) {
    return <SupportGuideWidget />;
  }

  return (
    <>
      <Script id="tawk-to-embed" src={EMBED_SRC} strategy="lazyOnload" crossOrigin="anonymous" />
      {HAS_MOBILE_CALL_BAR && isLoaded && !isChatOpen && !isConsentModalOpen && (
        <button
          type="button"
          onClick={openChat}
          aria-label="Open HP-Print Support live chat"
          className="md:hidden fixed bottom-[calc(1rem+var(--mobile-call-bar-offset,0px))] right-4 z-40 w-13 h-13 rounded-full bg-[#18232D] hover:bg-[#253341] text-white shadow-[0_8px_24px_rgba(24,35,45,0.22)] inline-flex items-center justify-center transition-[background-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.95] cursor-pointer"
        >
          <ChatLogoIcon className="w-6 h-6" />
        </button>
      )}
    </>
  );
}
