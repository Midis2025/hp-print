"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "motion/react";
import { Info, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getServiceBySlug, supportCategories } from "@/data/services";
import {
  connectionTypeOptions,
  contactMethodOptions,
  operatingSystemOptions,
  submitSupportRequestDemo,
  type IssueCategoryValue,
  type SupportRequestResult,
} from "@/services/supportRequest";
import { Button, ButtonLink } from "@/components/ui/Button";
import { TollFreeContact } from "@/components/support/TollFreeContact";
import { tollFreeCopy } from "@/config/support-contact";
import { EASE_OUT_EXPO } from "@/lib/motion";

const issueCategoryValues: [IssueCategoryValue, ...IssueCategoryValue[]] = [
  "other",
  ...supportCategories.map((cat) => cat.slug),
];

const supportRequestSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name."),
    email: z.string().trim().email("Enter a valid email address."),
    phone: z.string().trim().optional(),
    printerManufacturer: z.string().trim().min(2, "Enter the printer manufacturer."),
    printerModel: z.string().trim().optional(),
    operatingSystem: z.enum(operatingSystemOptions, {
      errorMap: () => ({ message: "Select your operating system." }),
    }),
    connectionType: z.enum(connectionTypeOptions, {
      errorMap: () => ({ message: "Select how the printer is connected." }),
    }),
    issueCategory: z.enum(issueCategoryValues, {
      errorMap: () => ({ message: "Select the issue category." }),
    }),
    description: z
      .string()
      .trim()
      .min(20, "Describe the problem in at least 20 characters.")
      .max(1500, "Keep the description under 1,500 characters."),
    preferredContactMethod: z.enum(contactMethodOptions),
    privacyConsent: z.boolean().refine((val) => val === true, {
      message: "Please confirm you have read the draft privacy notice.",
    }),
  })
  .superRefine((values, ctx) => {
    const phone = values.phone ?? "";
    if (phone && phone.replace(/\D/g, "").length < 7) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["phone"],
        message: "Enter a valid phone number or leave this field empty.",
      });
    }
    if (values.preferredContactMethod === "Phone" && !phone) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["phone"],
        message: "Add a phone number, or choose email as your preferred contact method.",
      });
    }
  });

type SupportRequestValues = z.input<typeof supportRequestSchema>;

const inputClass =
  "w-full h-11 px-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[16px] md:text-[14px] transition-[border-color,box-shadow] duration-[180ms] focus:border-[#315D7D] focus:ring-2 focus:ring-[#315D7D]/15 focus:outline-none";
const labelClass = "block text-[13px] font-medium text-[#18232D] mb-1.5";
const sectionHeadingClass =
  "font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D] mb-4";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-[12px] text-[#B91C1C]">
      {message}
    </p>
  );
}

const neverAskedFor = [
  "Computer or account passwords",
  "Wi-Fi passwords",
  "Payment card or banking information",
  "One-time passcodes (OTPs)",
  "Remote access credentials",
];

export function SupportRequestForm() {
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();

  const issueParam = searchParams.get("issue") ?? "";
  const matchedService = getServiceBySlug(issueParam);
  const matchedCategory = supportCategories.find((cat) => cat.slug === issueParam);
  const preselectedCategory: IssueCategoryValue | "" =
    matchedService?.category ?? matchedCategory?.slug ?? "";

  const [result, setResult] = useState<
    (SupportRequestResult & { categoryLabel: string }) | null
  >(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SupportRequestValues>({
    resolver: zodResolver(supportRequestSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      printerManufacturer: "",
      printerModel: "",
      operatingSystem: "" as SupportRequestValues["operatingSystem"],
      connectionType: "" as SupportRequestValues["connectionType"],
      issueCategory: preselectedCategory as SupportRequestValues["issueCategory"],
      description: "",
      preferredContactMethod: "Email",
      privacyConsent: false,
    },
  });

  // Keep the category in step with the ?issue= link the visitor arrived from.
  useEffect(() => {
    if (preselectedCategory) {
      setValue("issueCategory", preselectedCategory);
    }
  }, [preselectedCategory, setValue]);

  async function onSubmit(values: SupportRequestValues) {
    const submission = await submitSupportRequestDemo({
      ...values,
      relatedServiceSlug: matchedService?.slug,
    });
    const categoryLabel =
      supportCategories.find((cat) => cat.slug === values.issueCategory)?.label ??
      "Other / not sure";
    setResult({ ...submission, categoryLabel });
    // Discard every entered value: nothing is kept in memory or browser storage.
    reset();
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  }

  if (result) {
    return (
      <motion.div
        role="status"
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
        className="bg-white border border-[#E2E6E9] rounded-[4px] p-8 sm:p-10 max-w-2xl"
      >
        <div className="flex items-center gap-3 text-[#315D7D] mb-4">
          <Info className="w-6 h-6" aria-hidden="true" />
          <span className="text-[13px] font-semibold uppercase tracking-[0.08em]">
            Demonstration Only · Request Not Sent
          </span>
        </div>
        <h2 className="pf-subheading text-[#18232D]">
          Your details passed validation ({result.previewReference})
        </h2>
        <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
          The form for{" "}
          <span className="font-semibold text-[#18232D]">{result.categoryLabel}</span> is filled
          in correctly. {result.note} Nobody will contact you about it, and the information you
          entered has been discarded. The reference above is a preview label, not a ticket number.
        </p>
        <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
          In the meantime, the troubleshooting guides are available without submitting anything.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/troubleshooting" variant="primary" size="md">
            Browse Troubleshooting Guides
          </ButtonLink>
          <Button variant="secondary" size="md" onClick={() => setResult(null)}>
            Start Another Request
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
    >
      {/* Left: Contact, Printer & Issue Details */}
      <div className="lg:col-span-7 bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className={sectionHeadingClass}>Your Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="sr-name" className={labelClass}>
                Full Name *
              </label>
              <input
                id="sr-name"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "sr-name-error" : undefined}
                {...register("fullName")}
                className={inputClass}
              />
              <FieldError id="sr-name-error" message={errors.fullName?.message} />
            </div>

            <div>
              <label htmlFor="sr-email" className={labelClass}>
                Email Address *
              </label>
              <input
                id="sr-email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "sr-email-error" : undefined}
                {...register("email")}
                className={inputClass}
              />
              <FieldError id="sr-email-error" message={errors.email?.message} />
            </div>

            <div>
              <label htmlFor="sr-phone" className={labelClass}>
                Phone Number (Optional)
              </label>
              <input
                id="sr-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "sr-phone-error" : undefined}
                {...register("phone")}
                className={inputClass}
              />
              <FieldError id="sr-phone-error" message={errors.phone?.message} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="sr-contact-method" className={labelClass}>
                Preferred Contact Method *
              </label>
              <select
                id="sr-contact-method"
                {...register("preferredContactMethod")}
                className={inputClass}
              >
                {contactMethodOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E2E6E9]">
          <h2 className={sectionHeadingClass}>Printer and Device</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sr-manufacturer" className={labelClass}>
                Printer Manufacturer *
              </label>
              <input
                id="sr-manufacturer"
                type="text"
                placeholder="Brand name on the printer"
                aria-invalid={Boolean(errors.printerManufacturer)}
                aria-describedby={errors.printerManufacturer ? "sr-manufacturer-error" : undefined}
                {...register("printerManufacturer")}
                className={inputClass}
              />
              <FieldError
                id="sr-manufacturer-error"
                message={errors.printerManufacturer?.message}
              />
            </div>

            <div>
              <label htmlFor="sr-model" className={labelClass}>
                Printer Model (Optional)
              </label>
              <input
                id="sr-model"
                type="text"
                placeholder="Usually printed on the front or rear label"
                {...register("printerModel")}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="sr-os" className={labelClass}>
                Operating System *
              </label>
              <select
                id="sr-os"
                aria-invalid={Boolean(errors.operatingSystem)}
                aria-describedby={errors.operatingSystem ? "sr-os-error" : undefined}
                {...register("operatingSystem")}
                className={inputClass}
              >
                <option value="">Select an operating system</option>
                {operatingSystemOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <FieldError id="sr-os-error" message={errors.operatingSystem?.message} />
            </div>

            <div>
              <label htmlFor="sr-connection" className={labelClass}>
                Connection Type *
              </label>
              <select
                id="sr-connection"
                aria-invalid={Boolean(errors.connectionType)}
                aria-describedby={errors.connectionType ? "sr-connection-error" : undefined}
                {...register("connectionType")}
                className={inputClass}
              >
                <option value="">Select a connection type</option>
                {connectionTypeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <FieldError id="sr-connection-error" message={errors.connectionType?.message} />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E2E6E9]">
          <h2 className={sectionHeadingClass}>The Problem</h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="sr-category" className={labelClass}>
                Issue Category *
              </label>
              <select
                id="sr-category"
                aria-invalid={Boolean(errors.issueCategory)}
                aria-describedby={errors.issueCategory ? "sr-category-error" : undefined}
                {...register("issueCategory")}
                className={inputClass}
              >
                <option value="">Select an issue category</option>
                {supportCategories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.label}
                  </option>
                ))}
                <option value="other">Other / not sure</option>
              </select>
              <FieldError id="sr-category-error" message={errors.issueCategory?.message} />
              {matchedService && (
                <p className="mt-1.5 text-[13px] text-[#64748B]">
                  Preselected from{" "}
                  <Link
                    href={`/services/${matchedService.slug}`}
                    className="text-[#315D7D] underline underline-offset-2"
                  >
                    {matchedService.title}
                  </Link>
                  . You can change it.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="sr-description" className={labelClass}>
                Description of the Problem *
              </label>
              <textarea
                id="sr-description"
                rows={6}
                placeholder="What happens, any error message shown, when it started, and what you have already tried."
                aria-invalid={Boolean(errors.description)}
                aria-describedby={
                  errors.description ? "sr-description-error" : "sr-description-hint"
                }
                {...register("description")}
                className="w-full p-3 bg-white border border-[#E2E6E9] rounded-[4px] text-[16px] md:text-[14px] transition-[border-color,box-shadow] duration-[180ms] focus:border-[#315D7D] focus:ring-2 focus:ring-[#315D7D]/15 focus:outline-none"
              />
              <FieldError id="sr-description-error" message={errors.description?.message} />
              <p id="sr-description-hint" className="mt-1 text-[13px] text-[#64748B]">
                Do not include passwords or payment details.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[#E2E6E9]">
          <label className="inline-flex items-start gap-2.5 text-[14px] text-[#475569] cursor-pointer">
            <input
              type="checkbox"
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={errors.privacyConsent ? "sr-consent-error" : undefined}
              {...register("privacyConsent")}
              className="mt-1 h-4 w-4 accent-[#315D7D] cursor-pointer"
            />
            <span>
              I agree to my details being used to respond to this support request, as described in
              the draft{" "}
              <Link href="/privacy-policy" className="text-[#315D7D] underline underline-offset-2">
                Privacy Policy
              </Link>
              . *
            </span>
          </label>
          <FieldError id="sr-consent-error" message={errors.privacyConsent?.message} />
        </div>
      </div>

      {/* Right: Request Guidance & Submit Action */}
      <aside className="lg:col-span-5 bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 space-y-5">
        <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D]">
          Before You Submit
        </h2>

        <ul className="divide-y divide-[#E2E6E9] text-[14px]">
          <li className="py-3">
            <p className="font-medium text-[#18232D]">Helpful details to include</p>
            <p className="text-[13px] text-[#64748B] leading-relaxed mt-0.5">
              Exact error wording, indicator light pattern, and whether the printer worked before.
            </p>
          </li>
          <li className="py-3">
            <p className="font-medium text-[#18232D]">Try the guides first</p>
            <p className="text-[13px] text-[#64748B] leading-relaxed mt-0.5">
              Many common problems are covered in the{" "}
              <Link href="/troubleshooting" className="text-[#315D7D] underline underline-offset-2">
                troubleshooting guides
              </Link>
              , with no form required.
            </p>
          </li>
          <li className="py-3">
            <p className="font-medium text-[#18232D]">Prefer to call?</p>
            <p className="text-[13px] text-[#64748B] leading-relaxed mt-0.5">
              {tollFreeCopy.brandedLabel}: <TollFreeContact variant="inline" />. Calling is
              optional; you can use this form instead.
            </p>
          </li>
        </ul>

        <div className="pt-4 border-t border-[#E2E6E9]">
          <p className="flex items-center gap-2 text-[14px] font-medium text-[#18232D]">
            <ShieldCheck className="w-4 h-4 text-[#315D7D]" aria-hidden="true" />
            <span>We never ask for</span>
          </p>
          <ul className="mt-2.5 space-y-1.5 text-[14px] text-[#475569]">
            {neverAskedFor.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#64748B] mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <dl className="pt-4 border-t border-[#E2E6E9] space-y-2.5 text-[14px]">
          <div className="flex justify-between gap-4">
            <dt className="text-[#64748B]">Support Backend</dt>
            <dd className="text-[#64748B] text-right">Not connected (demo)</dd>
          </div>
        </dl>

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Validating..." : "Submit Demo Support Request"}
        </Button>

        <p className="text-[13px] text-[#64748B] leading-relaxed">
          {siteConfig.independentDisclosure}
        </p>
      </aside>
    </form>
  );
}
