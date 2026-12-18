import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getGuideBySlug,
  getRelatedGuides,
  troubleshootingGuides,
} from "@/data/troubleshooting";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return troubleshootingGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Troubleshooting Guide Not Found" };

  const title = `${guide.title}: Troubleshooting Guide`;
  return {
    title,
    description: guide.problemDescription,
    openGraph: { title, description: guide.problemDescription },
  };
}

const sectionHeadingClass =
  "font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D] mb-3";

function BulletList({ items, tone }: { items: string[]; tone: "accent" | "muted" }) {
  return (
    <ul className="space-y-2 text-[15px] text-[#475569] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            className={`w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 ${
              tone === "accent" ? "bg-[#315D7D]" : "bg-[#64748B]"
            }`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function TroubleshootingGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = getRelatedGuides(guide, 3);

  const contents = [
    { id: "problem", label: "1. Problem description" },
    { id: "symptoms", label: "2. Common symptoms" },
    { id: "causes", label: "3. Possible causes" },
    { id: "initial-checks", label: "4. Safe initial checks" },
    { id: "steps", label: "5. Step-by-step guidance" },
    { id: "limitations", label: "6. Model-specific limitations" },
    { id: "related", label: "7. Related support resources" },
  ];

  return (
    <div className="bg-[#F8F9F7] pf-page">
      <div className="pf-container">
        <Breadcrumbs
          items={[
            { label: "Troubleshooting", href: "/troubleshooting" },
            { label: guide.title },
          ]}
        />

        <div className="max-w-5xl">
          <div className="pb-8 border-b border-[#E2E6E9] [&>*]:max-w-[44rem]">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
              Troubleshooting Guide · {guide.categoryLabel}
            </p>
            <h1 className="pf-page-title text-[#18232D]">{guide.title}</h1>
            <p className="mt-3 text-[16px] text-[#64748B] leading-relaxed">
              {guide.problemDescription}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Table of Contents */}
            <nav
              aria-label="Guide sections"
              className="md:col-span-4 lg:col-span-3 bg-white border border-[#E2E6E9] rounded-[4px] p-5 md:sticky md:top-24"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#64748B] mb-3">
                Contents
              </p>
              <ul className="space-y-2 text-[14px]">
                {contents.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={`#${entry.id}`}
                      className="text-[#18232D] hover:text-[#315D7D] transition-colors"
                    >
                      {entry.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Guide Body */}
            <article className="md:col-span-8 lg:col-span-9 bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 space-y-8">
              <section id="problem" className="scroll-mt-24">
                <h2 className={sectionHeadingClass}>1. Problem description</h2>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  {guide.problemDescription}
                </p>
              </section>

              <section id="symptoms" className="scroll-mt-24">
                <h2 className={sectionHeadingClass}>2. Common symptoms</h2>
                <BulletList items={guide.commonSymptoms} tone="accent" />
              </section>

              <section id="causes" className="scroll-mt-24">
                <h2 className={sectionHeadingClass}>3. Possible causes</h2>
                <BulletList items={guide.possibleCauses} tone="muted" />
              </section>

              <section id="initial-checks" className="scroll-mt-24">
                <h2 className={sectionHeadingClass}>4. Safe initial checks</h2>
                <BulletList items={guide.safeInitialChecks} tone="accent" />
              </section>

              <section id="steps" className="scroll-mt-24">
                <h2 className={sectionHeadingClass}>5. Step-by-step guidance</h2>
                <ol className="border border-[#E2E6E9] rounded-[4px] divide-y divide-[#E2E6E9] text-[15px]">
                  {guide.stepByStepGuidance.map((step, idx) => (
                    <li key={step} className="px-4 sm:px-5 py-3.5 flex items-start gap-4">
                      <span className="text-[#64748B] font-medium tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[#18232D] leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="limitations" className="scroll-mt-24">
                <h2 className={sectionHeadingClass}>6. Model-specific limitations</h2>
                <div className="space-y-3 text-[15px] text-[#475569] leading-relaxed">
                  <p>{guide.modelLimitations}</p>
                  <p>
                    For model-specific instructions and verified driver downloads, use your printer
                    manufacturer&apos;s official support website.
                  </p>
                </div>
              </section>

              <section id="related" className="scroll-mt-24">
                <h2 className={sectionHeadingClass}>7. Related support resources</h2>
                <ul className="border border-[#E2E6E9] rounded-[4px] divide-y divide-[#E2E6E9] text-[15px]">
                  <li>
                    <Link
                      href={`/services/${guide.relatedServiceSlug}`}
                      className="group px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-[#18232D] hover:text-[#315D7D] transition-colors"
                    >
                      <span>
                        <span className="font-medium">{guide.relatedServiceTitle}</span>
                        <span className="text-[#64748B]"> · Support service</span>
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                  {relatedGuides.map((related) => (
                    <li key={related.id}>
                      <Link
                        href={`/troubleshooting/${related.slug}`}
                        className="group px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-[#18232D] hover:text-[#315D7D] transition-colors"
                      >
                        <span>
                          <span className="font-medium">{related.title}</span>
                          <span className="text-[#64748B]"> · Guide</span>
                        </span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="pt-7 border-t border-[#E2E6E9]">
                <h2 className={sectionHeadingClass}>Still not resolved?</h2>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  If the steps above did not help, you can describe the problem in a support
                  request. This is optional.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ButtonLink
                    href={`/support-request?issue=${encodeURIComponent(guide.relatedServiceSlug)}`}
                    variant="primary"
                    size="md"
                  >
                    <span>Request Support</span>
                    <ArrowRight className="w-4 h-4" />
                  </ButtonLink>
                  <ButtonLink href="/troubleshooting" variant="secondary" size="md">
                    All Troubleshooting Guides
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
