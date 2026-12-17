"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Phone } from "lucide-react";
import { getTollFreeState, tollFreeCopy } from "@/config/support-contact";
import { useConsentStore } from "@/store/consentStore";
import { useHydrated } from "@/hooks/useHydrated";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** Height of the bar's tappable row; other floating elements offset by this. */
const BAR_HEIGHT_PX = 56;
const OFFSET_VAR = "--mobile-call-bar-offset";

/**
 * Mobile-only sticky call bar. Renders nothing until a verified toll-free number
 * is configured, and waits until the cookie banner has been answered so the two
 * never stack. While visible it publishes its height as a CSS variable that the
 * chat launcher uses to sit above it, and reserves space below the footer.
 */
export function MobileCallBar() {
  const { isActive, telHref, display } = getTollFreeState();
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const hasResponded = useConsentStore((s) => s.hasResponded);
  const isModalOpen = useConsentStore((s) => s.isModalOpen);

  const isVisible = isActive && hydrated && hasResponded && !isModalOpen;

  useEffect(() => {
    const root = document.documentElement;
    if (isVisible) {
      root.style.setProperty(OFFSET_VAR, `${BAR_HEIGHT_PX}px`);
    } else {
      root.style.removeProperty(OFFSET_VAR);
    }
    return () => {
      root.style.removeProperty(OFFSET_VAR);
    };
  }, [isVisible]);

  if (!isActive || !telHref) {
    return null;
  }

  return (
    <>
      {/* Reserves room so the bar never covers the last footer links. */}
      {isVisible && (
        <div
          aria-hidden="true"
          className="md:hidden bg-[#18232D] pb-[env(safe-area-inset-bottom)]"
          style={{ height: BAR_HEIGHT_PX, boxSizing: "content-box" }}
        />
      )}

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#315D7D] border-t border-[#254861] pb-[env(safe-area-inset-bottom)]"
          >
            <a
              href={telHref}
              aria-label={`${tollFreeCopy.callAction}: ${display}`}
              style={{ height: BAR_HEIGHT_PX }}
              className="flex items-center justify-center gap-2.5 px-5 text-white text-[15px] font-medium tracking-[-0.01em] active:bg-[#254861] transition-colors duration-[180ms]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{tollFreeCopy.callAction}</span>
              {/* The number joins the label only where one line has room; it is always in the accessible name. */}
              <span className="hidden min-[430px]:inline whitespace-nowrap font-semibold tabular-nums">
                {display}
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
