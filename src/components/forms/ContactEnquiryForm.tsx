"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Info } from "lucide-react";
import { services } from "@/data/services";
import { submitEnquiryDemo, type EnquirySubmissionResult } from "@/services/enquiry";
import { Button } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional(),
  enquiryType: z.enum(["general", "printer-support", "website-feedback"]),
  serviceSlug: z.string().optional(),
  subject: z.string().min(3, "Please provide a brief subject."),
  message: z.string().min(10, "Please enter at least 10 characters in your message."),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you have read the draft privacy notice.",
  }),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

const fieldClass =
  "w-full h-11 px-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[16px] md:text-[14px] transition-[border-color,box-shadow] duration-[180ms] focus:border-[#315D7D] focus:ring-2 focus:ring-[#315D7D]/15 focus:outline-none";

export function ContactEnquiryForm() {
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
  const preselectedTopic = searchParams.get("topic") ?? "";

  const matchedService = services.find((s) => s.slug === preselectedTopic);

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
      enquiryType: matchedService ? "printer-support" : "general",
      serviceSlug: matchedService ? matchedService.slug : "",
      subject: matchedService ? `Support enquiry: ${matchedService.title}` : "",
      message: "",
      privacyConsent: false,
    },
  });

  useEffect(() => {
    if (matchedService) {
      setValue("enquiryType", "printer-support");
      setValue("serviceSlug", matchedService.slug);
      setValue("subject", `Support enquiry: ${matchedService.title}`);
    }
  }, [matchedService, setValue]);

  const enquiryType = useWatch({ control, name: "enquiryType" });

  async function onSubmit(values: EnquiryValues) {
    const result = await submitEnquiryDemo(values);
    setDemoResult(result);
    reset({
      fullName: "",
      email: "",
      phone: "",
      enquiryType: "general",
      serviceSlug: "",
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
          Use this form for general questions or a short printer support enquiry. Fields are checked
          in your browser only: no message is sent to an email server or CRM during this preview
          phase.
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
            <div className="text-[14px] text-[#18232D] leading-relaxed">
              <p className="font-semibold">
                Demonstration Only: Enquiry Not Sent ({demoResult.referenceId})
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
              placeholder="name@example.com"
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
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="enq-type" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
              Enquiry Type *
            </label>
            <select id="enq-type" {...register("enquiryType")} className={fieldClass}>
              <option value="general">General Enquiry</option>
              <option value="printer-support">Printer Support Enquiry</option>
              <option value="website-feedback">Website or Policy Question</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="enq-topic" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
            Support Topic {enquiryType === "printer-support" ? "(Recommended)" : "(Optional)"}
          </label>
          <select id="enq-topic" {...register("serviceSlug")} className={fieldClass}>
            <option value="">No specific topic selected</option>
            {services.map((s) => (
              <option key={s.id} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
          {enquiryType === "printer-support" && (
            <p className="mt-1.5 text-[13px] text-[#64748B]">
              For a specific fault, the{" "}
              <Link href="/support-request" className="text-[#315D7D] underline underline-offset-2">
                technical support request form
              </Link>{" "}
              collects the printer and device details needed to look into it.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-subject" className="block text-[13px] font-medium text-[#18232D] mb-1.5">
            Subject *
          </label>
          <input
            id="enq-subject"
            type="text"
            {...register("subject")}
            placeholder="Printer shows offline after a router change"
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
            placeholder="Describe your question. Do not include passwords or payment details."
            aria-invalid={Boolean(errors.message)}
            className="w-full p-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[16px] md:text-[14px] transition-[border-color,box-shadow] duration-[180ms] focus:border-[#315D7D] focus:ring-2 focus:ring-[#315D7D]/15 focus:outline-none"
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
