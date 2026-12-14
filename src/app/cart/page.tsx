"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useHydrated } from "@/hooks/useHydrated";
import { formatPrice } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function CartPage() {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: "Shopping Cart" }]} />

        <div className="mb-8 pb-6 border-b border-[#E2E6E9] flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
              Demonstration Cart
            </p>
            <h1 className="pf-page-title text-[#18232D]">Shopping Cart</h1>
          </div>
          {hydrated && items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-[13px] font-medium text-[#64748B] hover:text-[#18232D] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </div>

        {!hydrated ? (
          <div className="py-12 text-[14.5px] text-[#64748B]">Loading cart state...</div>
        ) : items.length === 0 ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="bg-white border border-[#E2E6E9] rounded-[4px] p-12 text-center max-w-2xl mx-auto my-8"
          >
            <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-semibold text-[#18232D]">
              Your shopping cart is empty
            </h2>
            <p className="mt-2.5 text-[15px] text-[#64748B]">
              Select any inkjet, laser, ink tank, or all-in-one printer from the catalogue to test
              the demonstration cart and checkout flow.
            </p>
            <div className="mt-7">
              <ButtonLink href="/shop" variant="primary" size="md">
                Explore Printers
              </ButtonLink>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Product Rows */}
            <div className="lg:col-span-8 bg-white border border-[#E2E6E9] rounded-[4px] divide-y divide-[#E2E6E9] overflow-hidden">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.productId}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: -16 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5"
                  >
                    <Link
                      href={`/product/${item.slug}`}
                      className="relative w-24 h-24 bg-[#F2F4F6] border border-[#E2E6E9] rounded-[4px] shrink-0 overflow-hidden"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-contain p-2.5"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                        {item.categoryLabel} · {item.modelNumber}
                      </p>
                      <Link
                        href={`/product/${item.slug}`}
                        className="mt-1 block font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D] hover:text-[#315D7D] transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-[13.5px] text-[#64748B] tabular-nums">
                        Unit price: {formatPrice(item.price, item.currency)} (Demo)
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5">
                      <div className="inline-flex items-center h-9 border border-[#E2E6E9] rounded-[4px]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="w-8 h-full inline-flex items-center justify-center text-[#18232D] hover:bg-[#F8F9F7] transition-transform duration-150 active:scale-[0.9] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-[13.5px] font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="w-8 h-full inline-flex items-center justify-center text-[#18232D] hover:bg-[#F8F9F7] transition-transform duration-150 active:scale-[0.9] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="w-20 text-right font-semibold text-[16px] text-[#18232D] tabular-nums">
                        {formatPrice(item.price * item.quantity, item.currency)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#64748B] hover:text-[#B91C1C] p-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Right Column: Order Summary */}
            <aside className="lg:col-span-4 bg-white border border-[#E2E6E9] rounded-[4px] p-6 space-y-5">
              <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D]">
                Order Summary (Demo)
              </h2>

              <dl className="space-y-3 text-[14px] pt-2 border-t border-[#E2E6E9]">
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Items</dt>
                  <dd className="font-medium text-[#18232D] tabular-nums">{totalCount}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Subtotal (Demo)</dt>
                  <dd className="font-medium text-[#18232D] tabular-nums">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Shipping & Tax</dt>
                  <dd className="text-[#64748B]">Not calculated in demo</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#E2E6E9] flex justify-between items-baseline">
                <span className="text-[15px] font-semibold text-[#18232D]">Estimated Total</span>
                <span className="text-[22px] font-semibold text-[#18232D] tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                <ButtonLink href="/checkout" variant="primary" size="lg" className="w-full">
                  <span>Proceed to Demo Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </ButtonLink>
                <ButtonLink href="/shop" variant="secondary" size="md" className="w-full">
                  Continue Shopping
                </ButtonLink>
              </div>

              <p className="text-[12px] text-[#64748B] leading-relaxed">
                Demonstration notice: Prices are temporary USD placeholders. No live taxes,
                shipping charges, or payment gateways are connected.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
