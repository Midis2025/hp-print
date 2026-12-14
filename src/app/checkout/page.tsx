"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useHydrated } from "@/hooks/useHydrated";
import { formatPrice } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a valid contact phone number."),
  addressLine: z.string().min(4, "Enter a street address."),
  city: z.string().min(2, "Enter a city."),
  stateRegion: z.string().min(2, "Enter a state or region."),
  postalCode: z.string().min(3, "Enter a postal code."),
  country: z.string().min(2, "Enter a country."),
  demoAcknowledged: z.boolean().refine((val) => val === true, {
    message: "Please confirm you understand this is a demonstration checkout.",
  }),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

function buildDemoReference() {
  return `DEMO-REVIEW-${String(Date.now()).slice(-5)}`;
}

const inputClass =
  "w-full h-10 px-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[14px] transition-[border-color,box-shadow] duration-[180ms] focus:border-[#315D7D] focus:ring-2 focus:ring-[#315D7D]/15 focus:outline-none";

export default function CheckoutPage() {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const items = useCartStore((s) => s.items);
  const [demoReview, setDemoReview] = useState<{
    reference: string;
    itemCount: number;
    subtotal: number;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      addressLine: "",
      city: "",
      stateRegion: "",
      postalCode: "",
      country: "United States",
      demoAcknowledged: false,
    },
  });

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  function onSubmit(values: CheckoutValues) {
    void values;
    setDemoReview({
      reference: buildDemoReference(),
      itemCount: totalCount,
      subtotal,
    });
  }

  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs
          items={[
            { label: "Cart", href: "/cart" },
            { label: "Demonstration Checkout" },
          ]}
        />

        <div className="mb-8 pb-6 border-b border-[#E2E6E9]">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
            Frontend Preview Only
          </p>
          <h1 className="pf-page-title text-[#18232D]">Demonstration Checkout</h1>
        </div>

        {/* Explicit Demo Disclaimer */}
        <div className="mb-8 p-4 sm:p-5 bg-[#E8EDF1] border border-[#CBD5E1] rounded-[4px] flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#315D7D] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-[13.5px] text-[#18232D] leading-relaxed">
            <p className="font-semibold">
              Demonstration Interface — No Payments or Real Orders Processed
            </p>
            <p className="text-[#475569] mt-0.5">
              This checkout validates shipping fields locally to preview the future purchase flow.
              No credit card details are requested, and submitted personal information is never
              stored or transmitted.
            </p>
          </div>
        </div>

        {!hydrated ? (
          <div className="py-10 text-[14px] text-[#64748B]">Loading checkout...</div>
        ) : demoReview ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className="bg-white border border-[#E2E6E9] rounded-[4px] p-8 sm:p-10 max-w-2xl"
          >
            <div className="flex items-center gap-3 text-[#315D7D] mb-4">
              <CheckCircle2 className="w-6 h-6" />
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em]">
                Demo Validation Preview Complete
              </span>
            </div>
            <h2 className="pf-subheading text-[#18232D]">
              Demonstration Order Review ({demoReview.reference})
            </h2>
            <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
              Your demonstration checkout form passed frontend validation for{" "}
              <span className="font-semibold text-[#18232D]">{demoReview.itemCount}</span>{" "}
              {demoReview.itemCount === 1 ? "item" : "items"} totaling{" "}
              <span className="font-semibold text-[#18232D]">
                {formatPrice(demoReview.subtotal)}
              </span>
              . No real order has been placed, no payment was captured, and your personal form
              inputs were discarded immediately.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/shop" variant="primary" size="md">
                Return to Catalogue
              </ButtonLink>
              <ButtonLink href="/cart" variant="secondary" size="md">
                Back to Cart
              </ButtonLink>
            </div>
          </motion.div>
        ) : items.length === 0 ? (
          <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-10 text-center max-w-xl">
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-semibold text-[#18232D]">
              Your cart is empty
            </h2>
            <p className="mt-2 text-[14.5px] text-[#64748B]">
              Add at least one printer to preview the demonstration checkout layout.
            </p>
            <div className="mt-6">
              <ButtonLink href="/shop" variant="primary" size="md">
                Browse Printers
              </ButtonLink>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
          >
            {/* Left: Customer & Shipping Form */}
            <div className="lg:col-span-7 bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D] mb-4">
                  Customer Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-name" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      {...register("fullName")}
                      placeholder="Jordan Mercer"
                      className={inputClass}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-email" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      {...register("email")}
                      placeholder="name@example.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-phone" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      {...register("phone")}
                      placeholder="+1 (555) 010-2000"
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E2E6E9]">
                <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D] mb-4">
                  Shipping Address (Demo Input)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-address" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
                      Street Address *
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      {...register("addressLine")}
                      placeholder="100 Demo Avenue, Suite 2B"
                      className={inputClass}
                    />
                    {errors.addressLine && (
                      <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                        {errors.addressLine.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-city" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
                      City *
                    </label>
                    <input id="chk-city" type="text" {...register("city")} className={inputClass} />
                    {errors.city && (
                      <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                        {errors.city.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-state" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
                      State / Region *
                    </label>
                    <input
                      id="chk-state"
                      type="text"
                      {...register("stateRegion")}
                      className={inputClass}
                    />
                    {errors.stateRegion && (
                      <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                        {errors.stateRegion.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-postal" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
                      Postal Code *
                    </label>
                    <input
                      id="chk-postal"
                      type="text"
                      {...register("postalCode")}
                      className={inputClass}
                    />
                    {errors.postalCode && (
                      <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                        {errors.postalCode.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-country" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
                      Country *
                    </label>
                    <input
                      id="chk-country"
                      type="text"
                      {...register("country")}
                      className={inputClass}
                    />
                    {errors.country && (
                      <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                        {errors.country.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E2E6E9]">
                <label className="inline-flex items-start gap-2.5 text-[13.5px] text-[#475569] cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("demoAcknowledged")}
                    className="mt-1 h-4 w-4 accent-[#315D7D] cursor-pointer"
                  />
                  <span>
                    I understand this is a demonstration checkout review. No payment details are
                    collected and no real order or shipment will be created.
                  </span>
                </label>
                {errors.demoAcknowledged && (
                  <p role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
                    {errors.demoAcknowledged.message}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Order Summary & Demo Review Action */}
            <aside className="lg:col-span-5 bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 space-y-5">
              <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D]">
                Order Summary
              </h2>

              <ul className="divide-y divide-[#E2E6E9] text-[14px]">
                {items.map((item) => (
                  <li key={item.productId} className="py-3 flex justify-between gap-4">
                    <div>
                      <p className="font-medium text-[#18232D]">{item.name}</p>
                      <p className="text-[12.5px] text-[#64748B]">
                        Qty {item.quantity} · {item.modelNumber}
                      </p>
                    </div>
                    <span className="font-medium text-[#18232D] tabular-nums">
                      {formatPrice(item.price * item.quantity, item.currency)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="pt-4 border-t border-[#E2E6E9] space-y-2.5 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Subtotal (Demo)</dt>
                  <dd className="font-medium text-[#18232D] tabular-nums">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Payment Gateway</dt>
                  <dd className="text-[#64748B]">Disabled in demo</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#E2E6E9] flex justify-between items-baseline">
                <span className="text-[15px] font-semibold text-[#18232D]">Demo Review Total</span>
                <span className="text-[22px] font-semibold text-[#18232D] tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Submit Demo Order Review
              </Button>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
