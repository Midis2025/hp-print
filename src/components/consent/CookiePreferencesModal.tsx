"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";
import { Button } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";
import type { CookiePreferences } from "@/types";

function CookieModalContent({
  preferences,
  closeModal,
  savePreferences,
  acceptAll,
  rejectNonEssential,
}: {
  preferences: CookiePreferences;
  closeModal: () => void;
  savePreferences: (prefs: {
    analytics: boolean;
    marketing: boolean;
    preferences: boolean;
    liveChat: boolean;
  }) => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [analytics, setAnalytics] = useState(preferences.analytics);
  const [marketing, setMarketing] = useState(preferences.marketing);
  const [prefs, setPrefs] = useState(preferences.preferences);
  const [liveChat, setLiveChat] = useState(preferences.liveChat);

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [closeModal]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReduced ? undefined : { opacity: 0 }}
        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
        className="fixed inset-0 bg-[#18232D]/45"
        onClick={closeModal}
        aria-hidden="true"
      />
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98, y: 4 }}
        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
        className="relative z-10 w-full max-w-lg bg-white border border-[#E2E6E9] rounded-[4px] shadow-lg overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[#E2E6E9] flex items-center justify-between">
          <h2
            id="cookie-modal-title"
            className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D]"
          >
            Manage Cookie Preferences
          </h2>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close cookie preferences"
            className="w-11 h-11 md:w-8 md:h-8 inline-flex items-center justify-center rounded-[4px] text-[#64748B] hover:text-[#18232D] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          <p className="text-[14px] text-[#64748B] leading-relaxed">
            No third-party analytics or marketing trackers are connected during this demonstration
            phase. Live chat is the only optional third-party service and is chosen separately.
            Your choices are stored locally in your browser.
          </p>

          <div className="border border-[#E2E6E9] rounded-[4px] divide-y divide-[#E2E6E9]">
            <div className="p-4 flex items-start justify-between gap-4 bg-[#F8F9F7]">
              <div>
                <p className="text-[14px] font-medium text-[#18232D]">Strictly Necessary</p>
                <p className="text-[13px] text-[#64748B] mt-0.5">
                  Required to store your cookie consent choice. No support form details are saved.
                </p>
              </div>
              <span className="text-[12px] font-medium text-[#315D7D] shrink-0">Always Active</span>
            </div>

            <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-[14px] font-medium text-[#18232D]">Preferences</p>
                <p className="text-[13px] text-[#64748B] mt-0.5">
                  Remembers display and regional options when available.
                </p>
              </div>
              <input
                type="checkbox"
                checked={prefs}
                onChange={(e) => setPrefs(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#315D7D] cursor-pointer"
              />
            </label>

            <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-[14px] font-medium text-[#18232D]">Live Chat (Text)</p>
                <p className="text-[13px] text-[#64748B] mt-0.5">
                  Loads the third-party, AI-assisted support chat. Text (text.com) sets its own cookies and
                  receives your IP address, browser details, pages viewed and messages. Not changed
                  by Reject Non-Essential; switch it off here to withdraw.
                </p>
              </div>
              <input
                type="checkbox"
                checked={liveChat}
                onChange={(e) => setLiveChat(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#315D7D] cursor-pointer"
              />
            </label>

            <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-[14px] font-medium text-[#18232D]">Analytics</p>
                <p className="text-[13px] text-[#64748B] mt-0.5">
                  Reserved for future anonymous storefront performance measurement.
                </p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#315D7D] cursor-pointer"
              />
            </label>

            <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-[14px] font-medium text-[#18232D]">Marketing</p>
                <p className="text-[13px] text-[#64748B] mt-0.5">
                  Reserved for future campaign attribution if explicitly enabled later.
                </p>
              </div>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#315D7D] cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#E2E6E9] bg-[#F8F9F7] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={rejectNonEssential}>
              Reject Non-Essential
            </Button>
            <Button variant="secondary" size="sm" onClick={acceptAll}>
              Accept All
            </Button>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() =>
              savePreferences({ analytics, marketing, preferences: prefs, liveChat })
            }
          >
            Save Preferences
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export function CookiePreferencesModal() {
  const hydrated = useHydrated();
  const isModalOpen = useConsentStore((s) => s.isModalOpen);
  const preferences = useConsentStore((s) => s.preferences);
  const closeModal = useConsentStore((s) => s.closeModal);
  const savePreferences = useConsentStore((s) => s.savePreferences);
  const acceptAll = useConsentStore((s) => s.acceptAll);
  const rejectNonEssential = useConsentStore((s) => s.rejectNonEssential);

  if (!hydrated) return null;

  return (
    <AnimatePresence>
      {isModalOpen && (
        <CookieModalContent
          preferences={preferences}
          closeModal={closeModal}
          savePreferences={savePreferences}
          acceptAll={acceptAll}
          rejectNonEssential={rejectNonEssential}
        />
      )}
    </AnimatePresence>
  );
}
