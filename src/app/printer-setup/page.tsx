import type { Metadata } from "next";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { setupSections } from "@/data/setup-guides";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Printer Setup Guide",
  description:
    "General printer setup guidance: preparation, power and cables, USB and wireless connection, driver installation, adding a printer on Windows and macOS, test pages and scanner configuration.",
};

export default function PrinterSetupPage() {
  return (
    <div className="bg-[#F8F9F7] pf-page">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: "Printer Setup" }]} />

        <div className="max-w-5xl">
          <div className="pb-8 border-b border-[#E2E6E9] [&>*]:max-w-[44rem]">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
              Setup Guidance · {setupSections.length} Stages
            </p>
            <h1 className="pf-page-title text-[#18232D]">Printer Setup Guide</h1>
            <p className="mt-3 text-[16px] text-[#64748B] leading-relaxed">
              A structured walkthrough for getting a printer from the box to its first test page,
              covering USB and wireless connections on Windows and macOS.
            </p>
          </div>

          <div className="mt-6 p-4 sm:p-5 bg-[#E8EDF1] border border-[#CBD5E1] rounded-[4px] flex items-start gap-3">
            <AlertTriangle
              className="w-5 h-5 text-[#315D7D] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[14px] text-[#18232D] leading-relaxed">
              Exact procedures depend on your printer model. Treat this page as general guidance
              and follow the official documentation from your printer manufacturer for
              model-specific installation requirements and verified driver downloads.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Table of Contents */}
            <nav
              aria-label="Setup stages"
              className="md:col-span-4 lg:col-span-3 bg-white border border-[#E2E6E9] rounded-[4px] p-5 md:sticky md:top-24"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#64748B] mb-3">
                Contents
              </p>
              <ul className="space-y-2 text-[14px]">
                {setupSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[#18232D] hover:text-[#315D7D] transition-colors"
                    >
                      {section.stepNumber}. {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Setup Stages */}
            <article className="md:col-span-8 lg:col-span-9 bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 space-y-8">
              {setupSections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#315D7D] mb-1.5">
                    Step {section.stepNumber}
                  </p>
                  <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D] mb-3">
                    {section.title}
                  </h2>
                  <p className="text-[15px] text-[#475569] leading-relaxed">{section.summary}</p>
                  <ul className="mt-4 space-y-2 text-[15px] text-[#475569] leading-relaxed">
                    {section.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#315D7D] mt-2.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {section.modelNote && (
                    <p className="mt-4 text-[13px] text-[#64748B] leading-relaxed">
                      Model note: {section.modelNote}
                    </p>
                  )}
                </section>
              ))}

              <section className="pt-7 border-t border-[#E2E6E9]">
                <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D] mb-3">
                  Setup not going as expected?
                </h2>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  Check the troubleshooting guides for the specific symptom, or describe where the
                  setup stopped in a support request.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ButtonLink
                    href="/support-request?issue=printer-installation"
                    variant="primary"
                    size="md"
                  >
                    <span>Request Setup Support</span>
                    <ArrowRight className="w-4 h-4" />
                  </ButtonLink>
                  <ButtonLink href="/troubleshooting" variant="secondary" size="md">
                    Browse Troubleshooting Guides
                  </ButtonLink>
                </div>
                <p className="mt-5 text-[13px] text-[#64748B] leading-relaxed">
                  {siteConfig.independentDisclosure}
                </p>
              </section>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
