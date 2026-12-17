import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common printer support questions: offline printers, Wi-Fi setup, driver installation, paper feed problems, scanning and how to request independent support.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: "Frequently Asked Questions" }]} />

        <div className="mb-10 pb-8 border-b border-[#E2E6E9] max-w-2xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
            Support & Guidance
          </p>
          <h1 className="pf-page-title text-[#18232D]">Frequently Asked Questions</h1>
          <p className="mt-3 text-[15.5px] text-[#64748B] leading-relaxed">
            Short answers to common printer problems. Steps vary by printer model and operating
            system, so check your manufacturer&apos;s official documentation for exact instructions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 bg-white border border-[#E2E6E9] rounded-[4px] px-6 sm:px-8 py-4">
            <FaqAccordion items={faqs} />
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-6">
              <h2 className="font-[family-name:var(--font-manrope)] text-[18px] font-semibold text-[#18232D]">
                Still need help with your printer?
              </h2>
              <p className="mt-2 text-[14px] text-[#64748B] leading-relaxed">
                Describe the problem in a support request, or browse the troubleshooting guides first.
              </p>
              <div className="mt-5">
                <ButtonLink href="/support-request" variant="primary" size="md" className="w-full">
                  Request Support
                </ButtonLink>
                <ButtonLink
                  href="/troubleshooting"
                  variant="secondary"
                  size="md"
                  className="w-full mt-3"
                >
                  Troubleshooting Guides
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
