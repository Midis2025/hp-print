"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/format";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="border-t border-[#E2E6E9] divide-y divide-[#E2E6E9]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${item.id}-panel`;
        const buttonId = `${item.id}-trigger`;

        return (
          <div key={item.id} className="py-5">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group"
              >
                <span className="font-[family-name:var(--font-manrope)] text-[16px] sm:text-[17px] font-semibold text-[#18232D] group-hover:text-[#315D7D] transition-colors duration-200">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-[#64748B] shrink-0 mt-0.5 transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen && "rotate-180 text-[#315D7D]"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 pr-8">
                    <p className="text-[14.5px] sm:text-[15px] text-[#64748B] leading-relaxed">
                      {item.answer}
                    </p>
                    {item.isDemoPolicyNote && (
                      <p className="mt-2 text-[12px] font-medium text-[#315D7D]">
                        Note: Placeholder commercial policy pending client approval.
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
