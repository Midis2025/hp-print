"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";
import { Button } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function CookieBanner() {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const hasResponded = useConsentStore((s) => s.hasResponded);
  const isModalOpen = useConsentStore((s) => s.isModalOpen);
  const acceptAll = useConsentStore((s) => s.acceptAll);
  const rejectNonEssential = useConsentStore((s) => s.rejectNonEssential);
  const openModal = useConsentStore((s) => s.openModal);

  if (!hydrated) {
    return null;
  }

  const isVisible = !hasResponded && !isModalOpen;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          aria-label="Cookie consent notice"
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: 10 }}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          className="fixed bottom-4 left-4 right-4 md:right-auto md:left-6 md:bottom-6 md:max-w-md z-40 bg-white border border-[#E2E6E9] rounded-[4px] shadow-md p-5"
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-[#18232D]">
                Cookie Preferences
              </h2>
            </div>
            <p className="text-[13px] text-[#64748B] leading-relaxed">
              This site uses strictly necessary local storage only to remember your cookie choice.
              Optional analytics, preferences, marketing and third-party live chat are off by default; the
              chat button asks separately. Read
              our{" "}
              <Link href="/cookie-policy" className="text-[#315D7D] underline underline-offset-2">
                Cookie Policy
              </Link>
              .
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Button variant="primary" size="sm" onClick={acceptAll}>
                Accept all
              </Button>
              <Button variant="secondary" size="sm" onClick={rejectNonEssential}>
                Reject non-essential
              </Button>
              <Button variant="ghost" size="sm" onClick={openModal}>
                Manage preferences
              </Button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
