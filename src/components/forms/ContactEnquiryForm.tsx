"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Info } from "lucide-react";
import { products } from "@/data/products";
import { submitEnquiryDemo, type EnquirySubmissionResult } from "@/services/enquiry";
import { Button } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional(),
  enquiryType: z.enum(["general", "product", "bulk-office", "support"]),
  productSlug: z.string().optional(),
  subject: z.string().min(3, "Please provide a brief subject."),
  message: z.string().min(10, "Please enter at least 10 characters in your message."),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you have read the draft privacy notice.",
  }),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

const fieldClass =
  "w-full h-10 px-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[14px] transition-[border-color,box-shadow] duration-[180ms] focus:border-[#315D7D] focus:ring-2 focus:ring-[#315D7D]/15 focus:outline-none";

export function ContactEnquiryForm() {
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
  const preselectedProduct = searchParams.get("product") ?? "";

  const matchedProduct = products.find((p) => p.slug === preselectedProduct);

  const [demoResult, setDemoResult] = useState<EnquirySubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      enquiryType: matchedProduct ? "product" : "general",
      productSlug: matchedProduct ? matchedProduct.slug : "",
      subject: matchedProduct ? `Product enquiry: ${matchedProduct.name}` : "",
      message: "",
      privacyConsent: false,
    },
  });

  useEffect(() => {
    if (matchedProduct) {
      setValue("enquiryType", "product");
      setValue("productSlug", matchedProduct.slug);
      setValue("subject", `Product enquiry: ${matchedProduct.name}`);
    }
  }, [matchedProduct, setValue]);

  const enquiryType = useWatch({ control, name: "enquiryType" });

  async function onSubmit(values: EnquiryValues) {
    const result = await submitEnquiryDemo(values);
    setDemoResult(result);
    reset({
      fullName: "",
      email: "",
      phone: "",
      enquiryType: "general",
      productSlug: "",
      subject: "",
      message: "",
      privacyConsent: false,
    });
  }

  return (
    <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8">
      <div className="mb-6 pb-5 border-b border-[#E2E6E9]">
        <h2 className="font-[family-name:var(--font-manrope)] text-[21px] font-semibold text-[#18232D]">
          Send an Enquiry (Demonstration)
        </h2>
        <p className="mt-1.5 text-[14px] text-[#64748B]">
          Fields are validated locally. No message is transmitted to an external email server or CRM
          during this preview phase.
        </p>
      </div>

      <AnimatePresence>
        {demoResult && (
          <motion.div
            role="status"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="mb-6 p-4 bg-[#E8EDF1] border border-[#CBD5E1] rounded-[4px] flex items-start gap-3"
          >
            <Info className="w-5 h-5 text-[#315D7D] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-[13.5px] text-[#18232D] leading-relaxed">
              <p className="font-semibold">
                Demonstration Enquiry Validated ({demoResult.referenceId})
              </p>
              <p className="text-[#475569] mt-0.5">
                {demoResult.note} Your form inputs were not delivered or stored.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-name" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
              Full Name *
            </label>
            <input
              id="enq-name"
              type="text"
              {...register("fullName")}
              placeholder="Alex Mercer"
              aria-invalid={Boolean(errors.fullName)}
              className={fieldClass}
            />
            <AnimatePresence>
              {errors.fullName && (
                <motion.p
                  role="alert"
                  initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="mt-1 text-[12px] text-[#B91C1C]"
                >
                  {errors.fullName.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div>
            <label htmlFor="enq-email" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
              Email Address *
            </label>
            <input
              id="enq-email"
              type="email"
              {...register("email")}
              placeholder="name@company.example"
              aria-invalid={Boolean(errors.email)}
              className={fieldClass}
            />
            <AnimatePresence>
              {errors.email && (
                <motion.p
                  role="alert"
                  initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="mt-1 text-[12px] text-[#B91C1C]"
                >
                  {errors.email.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-phone" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
              Phone Number (Optional)
            </label>
            <input
              id="enq-phone"
              type="tel"
              {...register("phone")}
              placeholder="+1 (555) 010-2000"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="enq-type" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
              Enquiry Type *
            </label>
            <select id="enq-type" {...register("enquiryType")} className={fieldClass}>
              <option value="general">General Enquiry</option>
              <option value="product">Product-Specific Enquiry</option>
              <option value="bulk-office">Office & Multi-Unit Sizing</option>
              <option value="support">Technical / Policy Question</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="enq-product" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
            Interested Product {enquiryType === "product" ? "(Recommended)" : "(Optional)"}
          </label>
          <select id="enq-product" {...register("productSlug")} className={fieldClass}>
            <option value="">No specific model selected</option>
            {products.map((p) => (
              <option key={p.id} value={p.slug}>
                {p.name} ({p.modelNumber})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-subject" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
            Subject *
          </label>
          <input
            id="enq-subject"
            type="text"
            {...register("subject")}
            placeholder="Sizing a monochrome laser printer for a 6-person office"
            aria-invalid={Boolean(errors.subject)}
            className={fieldClass}
          />
          <AnimatePresence>
            {errors.subject && (
              <motion.p
                role="alert"
                initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className="mt-1 text-[12px] text-[#B91C1C]"
              >
                {errors.subject.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label htmlFor="enq-message" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
            Message *
          </label>
          <textarea
            id="enq-message"
            rows={5}
            {...register("message")}
            placeholder="Share your monthly page volume, paper sizes, or connectivity requirements..."
            aria-invalid={Boolean(errors.message)}
            className="w-full p-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[14px] transition-[border-color,box-shadow] duration-[180ms] focus:border-[#315D7D] focus:ring-2 focus:ring-[#315D7D]/15 focus:outline-none"
          />
          <AnimatePresence>
            {errors.message && (
              <motion.p
                role="alert"
                initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className="mt-1 text-[12px] text-[#B91C1C]"
              >
                {errors.message.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label className="inline-flex items-start gap-2.5 text-[13px] text-[#475569] cursor-pointer">
            <input
              type="checkbox"
              {...register("privacyConsent")}
              className="mt-1 h-4 w-4 accent-[#315D7D] cursor-pointer"
            />
            <span>
              I acknowledge this is a demonstration form and have reviewed the draft{" "}
              <Link href="/privacy-policy" className="text-[#315D7D] underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          <AnimatePresence>
            {errors.privacyConsent && (
              <motion.p
                role="alert"
                initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className="mt-1 text-[12px] text-[#B91C1C]"
              >
                {errors.privacyConsent.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Validating..." : "Submit Demo Enquiry"}
        </Button>
      </form>
    </div>
  );
}
