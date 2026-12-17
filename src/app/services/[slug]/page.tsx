import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getRelatedServices, getServiceBySlug, services } from "@/data/services";
import { getGuidesForService } from "@/data/troubleshooting";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceDetailsClient } from "@/components/services/ServiceDetailsClient";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ButtonLink } from "@/components/ui/Button";
import { CallSupportButton } from "@/components/support/CallSupportButton";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Support Service Not Found" };

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

const listHeadingClass =
  "font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D] mb-3";

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service, 4);
  const guides = getGuidesForService(service);
  const faqItems = service.faqs.map((faq, idx) => ({
    id: `${service.id}-faq-${idx}`,
    question: faq.question,
    answer: faq.answer,
    category: "Troubleshooting" as const,
  }));

  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            {
              label: service.categoryLabel,
              href: `/services?category=${service.category}`,
            },
            { label: service.title },
          ]}
        />

        <ServiceDetailsClient service={service} />

        {/* Lower Details: Introduction, Symptoms, Causes, Steps */}
        <div className="mt-16 pt-12 border-t border-[#E2E6E9] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="pf-subheading text-[#18232D] mb-3">Service Overview</h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                {service.fullDescription}
              </p>
              <p className="mt-3 text-[12.5px] text-[#64748B]">
                Exact menus and steps vary by printer model, firmware and operating system version.
              </p>
            </div>

            <div>
              <h3 className={listHeadingClass}>Common Symptoms</h3>
              <ul className="space-y-2 text-[14.5px] text-[#475569]">
                {service.commonSymptoms.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#315D7D] mt-2 shrink-0" />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={listHeadingClass}>Possible Causes</h3>
              <ul className="space-y-2 text-[14.5px] text-[#475569]">
                {service.possibleCauses.map((cause) => (
                  <li key={cause} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#64748B] mt-2 shrink-0" />
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div id="troubleshooting-steps" className="scroll-mt-28">
              <h2 className="pf-subheading text-[#18232D] mb-4">Basic Troubleshooting Steps</h2>
              <div className="bg-white border border-[#E2E6E9] rounded-[4px] overflow-hidden">
                <ol className="divide-y divide-[#E2E6E9] text-[14px]">
                  {service.troubleshootingSteps.map((step, idx) => (
                    <li key={step} className="px-5 py-3.5 flex items-start gap-4">
                      <span className="text-[#64748B] font-medium tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[#18232D] leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="bg-white border border-[#E2E6E9] rounded-[4px] overflow-hidden">
              <dl className="divide-y divide-[#E2E6E9] text-[14px]">
                <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-[#64748B]">Relevant Operating Systems</dt>
                  <dd className="sm:col-span-2 font-medium text-[#18232D]">
                    {service.operatingSystems.join(" · ")}
                  </dd>
                </div>
                <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-[#64748B]">Drivers and Software</dt>
                  <dd className="sm:col-span-2 text-[#18232D] leading-relaxed">
                    {service.officialDriverNote}
                  </dd>
                </div>
                <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-[#64748B]">When Further Assistance May Be Needed</dt>
                  <dd className="sm:col-span-2 text-[#18232D] leading-relaxed">
                    {service.whenToRequestSupport}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-5">
              <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D]">
                Need Further Assistance?
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                <ButtonLink
                  href={`/support-request?issue=${encodeURIComponent(service.slug)}`}
                  variant="primary"
                  size="md"
                >
                  <span>Request Technical Support</span>
                  <ArrowRight className="w-4 h-4" />
                </ButtonLink>
                <CallSupportButton size="md" />
              </div>
            </div>

            {guides.length > 0 && (
              <div>
                <h3 className={listHeadingClass}>Related Troubleshooting Guides</h3>
                <ul className="bg-white border border-[#E2E6E9] rounded-[4px] divide-y divide-[#E2E6E9] text-[14px]">
                  {guides.map((guide) => (
                    <li key={guide.id}>
                      <Link
                        href={`/troubleshooting/${guide.slug}`}
                        className="group px-5 py-3.5 flex items-center justify-between gap-4 text-[#18232D] hover:text-[#315D7D] transition-colors"
                      >
                        <span className="font-medium">{guide.title}</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 md:group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Service FAQs */}
        {faqItems.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E2E6E9] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="pf-subheading text-[#18232D]">Frequently asked questions</h2>
              <p className="mt-3 text-[15px] text-[#64748B] leading-relaxed">
                Short answers about {service.title.toLowerCase()}. If your situation is different,
                describe it in a support request.
              </p>
              <div className="mt-5">
                <ButtonLink
                  href={`/support-request?issue=${encodeURIComponent(service.slug)}`}
                  variant="primary"
                  size="md"
                >
                  <span>Request Support</span>
                  <ArrowRight className="w-4 h-4" />
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={faqItems} />
            </div>
          </section>
        )}

        {/* Related Services */}
        <section className="mt-16 pt-12 border-t border-[#E2E6E9]">
          <h2 className="pf-section-title text-[#18232D] mb-8">Related support services</h2>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ServiceCard key={item.id} service={item} />
            ))}
          </StaggerGrid>
        </section>
      </div>
    </div>
  );
}
