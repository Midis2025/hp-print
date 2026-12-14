"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm demonstration consent to preview submission.",
  }),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterSection() {
  const [demoSubmittedEmail, setDemoSubmittedEmail] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "", consent: false },
  });

  function onSubmit(values: NewsletterValues) {
    setDemoSubmittedEmail(values.email);
    reset();
  }

  return (
    <section className="pf-section bg-[#E8EDF1] border-t border-[#E2E6E9]">
      <div className="pf-container">
        <div className="max-w-3xl mx-auto bg-white border border-[#E2E6E9] rounded-[4px] p-7 sm:p-10">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
            Product Updates · Demonstration Form
          </p>
          <h2 className="pf-subheading text-[#18232D]">
            Hardware announcements & specification notes
          </h2>
          <p className="mt-2 text-[14.5px] text-[#64748B] leading-relaxed">
            Receive occasional updates on new Printform models and firmware revisions. This form
            validates input locally as a frontend demonstration and does not subscribe an address
            to a live mailing list.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.example"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                  className="w-full h-11 px-3.5 bg-white border border-[#E2E6E9] rounded-[4px] text-[14.5px] text-[#18232D] placeholder:text-[#94A3B8] transition-[border-color,box-shadow] duration-[180ms] focus:border-[#315D7D] focus:ring-2 focus:ring-[#315D7D]/15 focus:outline-none"
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      role="alert"
                      initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      className="mt-1.5 text-[12.5px] text-[#B91C1C]"
                    >
                      {errors.email.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
                Preview Subscribe
              </Button>
            </div>

            <div>
              <label className="inline-flex items-start gap-2.5 text-[13px] text-[#64748B] cursor-pointer">
                <input
                  type="checkbox"
                  {...register("consent")}
                  className="mt-1 h-4 w-4 accent-[#315D7D] cursor-pointer"
                />
                <span>
                  I acknowledge this is a demonstration interface and no email subscription is
                  transmitted. See our draft{" "}
                  <Link href="/privacy-policy" className="text-[#315D7D] underline underline-offset-2">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              <AnimatePresence>
                {errors.consent && (
                  <motion.p
                    role="alert"
                    initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="mt-1 text-[12.5px] text-[#B91C1C]"
                  >
                    {errors.consent.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>

          <AnimatePresence>
            {demoSubmittedEmail && (
              <motion.div
                role="status"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="mt-5 p-4 bg-[#F8F9F7] border border-[#E2E6E9] rounded-[4px] flex items-start gap-3"
              >
                <Info className="w-4 h-4 text-[#315D7D] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-[13.5px] text-[#18232D]">
                  <p className="font-medium">Demonstration validation complete</p>
                  <p className="text-[#64748B] mt-0.5">
                    Input for <span className="font-medium text-[#18232D]">{demoSubmittedEmail}</span>{" "}
                    passed validation. Because no email backend is connected, no subscription was
                    registered or stored.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
