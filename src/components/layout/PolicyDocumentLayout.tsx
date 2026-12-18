import { AlertTriangle } from "lucide-react";
import type { PolicyDocument } from "@/types";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

interface PolicyDocumentLayoutProps {
  policy: PolicyDocument;
}

export function PolicyDocumentLayout({ policy }: PolicyDocumentLayoutProps) {
  return (
    <div className="bg-[#F8F9F7] pf-page">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: policy.title }]} />

        <div className="max-w-5xl">
          <div className="pb-8 border-b border-[#E2E6E9] [&>*]:max-w-[44rem]">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
              Draft Legal Document · Last Updated: {policy.lastUpdated}
            </p>
            <h1 className="pf-page-title text-[#18232D]">{policy.title}</h1>
            <p className="mt-3 text-[16px] text-[#64748B] leading-relaxed">
              {policy.subtitle}
            </p>
          </div>

          <div className="mt-6 p-4 sm:p-5 bg-[#E8EDF1] border border-[#CBD5E1] rounded-[4px] flex items-start gap-3">
            <AlertTriangle
              className="w-5 h-5 text-[#315D7D] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[14px] text-[#18232D] leading-relaxed">
              {policy.draftNotice}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Table of Contents */}
            <nav
              aria-label="Policy sections"
              className="md:col-span-4 lg:col-span-3 bg-white border border-[#E2E6E9] rounded-[4px] p-5 md:sticky md:top-24"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#64748B] mb-3">
                Contents
              </p>
              <ul className="space-y-2 text-[14px]">
                {policy.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[#18232D] hover:text-[#315D7D] transition-colors"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Policy Body */}
            <article className="md:col-span-8 lg:col-span-9 bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 space-y-8">
              {policy.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D] mb-3">
                    {section.heading}
                  </h2>
                  <div className="space-y-3 text-[15px] text-[#475569] leading-relaxed">
                    {section.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
