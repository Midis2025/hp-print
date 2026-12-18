import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { troubleshootingGuides } from "@/data/troubleshooting";
import { faqs } from "@/data/faqs";
import { HeroSection } from "@/components/home/HeroSection";
import { ServiceStrip } from "@/components/home/ServiceStrip";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PrinterTypesSection } from "@/components/home/PrinterTypesSection";
import { HowSupportWorksSection } from "@/components/home/HowSupportWorksSection";
import { LifestyleFeatureSection } from "@/components/home/LifestyleFeatureSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { SupportCtaSection } from "@/components/home/SupportCtaSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
};

export default function HomePage() {
  const commonProblems = troubleshootingGuides.slice(0, 8);

  return (
    <>
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Service Information Strip */}
      <ServiceStrip />

      {/* Section 3: Support Services (8 Services) */}
      <section id="support-services" className="pf-section bg-[#F8F9F7]">
        <div className="pf-container">
          <SectionHeader
            eyebrow="Support Services"
            title="Complete Printer Support for Everyday Needs"
            description="Explore practical assistance for printer installation, connectivity, software configuration and common technical problems."
            actionLabel="Browse All Services"
            actionHref="/services"
          />

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Section 4: Common Printer Problems */}
      <section className="pf-section bg-white border-t border-[#E2E6E9]">
        <div className="pf-container">
          <SectionHeader
            eyebrow="Common Issues"
            title="What Problem Are You Experiencing?"
            description="Find practical guidance for common printer problems and understand the next steps."
            actionLabel="View All Troubleshooting Guides"
            actionHref="/troubleshooting"
          />

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {commonProblems.map((issue) => (
              <Link
                key={issue.id}
                href={`/troubleshooting/${issue.slug}`}
                className="group bg-[#F8F9F7] border border-[#E2E6E9] rounded-[4px] p-5 flex flex-col justify-between gap-4 h-full transition-[border-color,box-shadow] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:border-[#315D7D] md:hover:bg-white md:hover:shadow-[0_6px_20px_rgba(24,35,45,0.05)]"
              >
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.09em] text-[#64748B] mb-1.5">
                    {issue.categoryLabel}
                  </p>
                  <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D] md:group-hover:text-[#315D7D] transition-colors">
                    {issue.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#64748B] leading-relaxed">
                    {issue.problemDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E6E9] flex items-center justify-between text-[13px] font-medium text-[#315D7D]">
                  <span>View troubleshooting guide</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 md:group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Section 5: Printer Types */}
      <PrinterTypesSection />

      {/* Section 6: How Support Works */}
      <HowSupportWorksSection />

      {/* Section 7: About HP-Print Editorial Section */}
      <LifestyleFeatureSection />

      {/* Section 8: Why Choose HP-Print */}
      <WhyChooseSection />

      {/* Section 9: Frequently Asked Questions */}
      <section className="pf-section bg-[#F8F9F7]">
        <div className="pf-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2.5">
                Common Questions
              </p>
              <h2 className="pf-section-title text-[#18232D]">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-[15px] text-[#64748B] leading-relaxed">
                Straightforward answers covering offline queues, wireless configuration, drivers,
                and independent support scope.
              </p>
              <Link
                href="/faq"
                className="mt-3 inline-flex items-center min-h-11 text-[14px] font-medium text-[#315D7D] hover:text-[#254861] underline underline-offset-4"
              >
                View full FAQ page
              </Link>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Final Support CTA */}
      <SupportCtaSection />
    </>
  );
}
