"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useHydrated } from "@/hooks/useHydrated";
import { formatPrice } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { EASE_OUT_EXPO, MOTION_DURATION } from "@/lib/motion";

export function CartDrawer() {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        closeDrawer();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, closeDrawer]);

  if (!hydrated) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 bg-[#18232D]/40"
            onClick={closeDrawer}
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReduced ? undefined : { x: "100%" }}
            transition={{ duration: MOTION_DURATION.drawer, ease: EASE_OUT_EXPO }}
            className="relative z-10 w-full max-w-md bg-white h-full border-l border-[#E2E6E9] flex flex-col shadow-xl"
          >
            <div className="px-6 h-16 border-b border-[#E2E6E9] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#315D7D]" />
                <h2 className="font-[family-name:var(--font-manrope)] text-[16px] font-semibold text-[#18232D]">
                  Shopping Cart ({totalCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="w-8 h-8 inline-flex items-center justify-center rounded-[4px] text-[#64748B] hover:text-[#18232D] hover:bg-[#F8F9F7] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="py-16 text-center"
                >
                  <p className="text-[15px] font-medium text-[#18232D]">Your cart is empty</p>
                  <p className="mt-1.5 text-[13px] text-[#64748B]">
                    Browse the demonstration catalogue to add printer hardware.
                  </p>
                  <div className="mt-6">
                    <ButtonLink href="/shop" variant="primary" size="sm" onClick={closeDrawer}>
                      Browse Printers
                    </ButtonLink>
                  </div>
                </motion.div>
              ) : (
                <ul className="divide-y divide-[#E2E6E9]">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.productId}
                        layout={!prefersReduced}
                        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, x: 16 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="py-4 flex gap-4"
                      >
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="relative w-20 h-20 bg-[#F8F9F7] border border-[#E2E6E9] rounded-[4px] shrink-0 overflow-hidden"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-contain p-2"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[11px] uppercase tracking-[0.06em] text-[#64748B]">
                                {item.categoryLabel}
                              </p>
                              <Link
                                href={`/product/${item.slug}`}
                                onClick={closeDrawer}
                                className="text-[14px] font-medium text-[#18232D] hover:text-[#315D7D] line-clamp-1"
                              >
                                {item.name}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.productId)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#64748B] hover:text-[#18232D] p-1 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#E2E6E9] rounded-[4px]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                aria-label={`Decrease quantity for ${item.name}`}
                                className="w-7 h-7 inline-flex items-center justify-center text-[#18232D] hover:bg-[#F8F9F7] transition-transform duration-150 active:scale-[0.9] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-[13px] font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                aria-label={`Increase quantity for ${item.name}`}
                                className="w-7 h-7 inline-flex items-center justify-center text-[#18232D] hover:bg-[#F8F9F7] transition-transform duration-150 active:scale-[0.9] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-[14px] font-semibold text-[#18232D] tabular-nums">
                              {formatPrice(item.price * item.quantity, item.currency)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-[#E2E6E9] bg-[#F8F9F7]">
                <div className="flex items-center justify-between text-[15px] mb-1">
                  <span className="text-[#64748B]">Subtotal (Demo)</span>
                  <span className="font-semibold text-[#18232D] tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="text-[12px] text-[#64748B] mb-4">
                  Taxes, shipping, and real billing are inactive in demonstration mode.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <ButtonLink href="/cart" variant="secondary" size="md" onClick={closeDrawer}>
                    View Cart
                  </ButtonLink>
                  <ButtonLink href="/checkout" variant="primary" size="md" onClick={closeDrawer}>
                    Demo Checkout
                  </ButtonLink>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
