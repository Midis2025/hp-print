import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import {
  EditorialImageReveal,
  EditorialTextReveal,
} from "@/components/motion/EditorialReveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Editorial overview of the Printform demonstration storefront, hardware curation philosophy, and customer assistance approach.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F8F9F7]">
      {/* Page Introduction */}
      <section className="py-10 md:py-16 border-b border-[#E2E6E9]">
        <div className="pf-container">
          <Breadcrumbs items={[{ label: "About Us" }]} />

          <div className="max-w-3xl">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-3">
              Company Overview · Demonstration Content
            </p>
            <h1 className="pf-page-title text-[#18232D]">
              Thoughtful printing hardware, presented without clutter.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] text-[#64748B] leading-relaxed">
              {siteConfig.brandName} is a demonstration retail concept built around a simple goal:
              helping households, independent designers, and structured offices compare printer
              architecture clearly—without inflated claims or confusing model matrices.
            </p>
          </div>

          <EditorialImageReveal className="mt-10 relative aspect-[16/9] lg:aspect-[21/10] w-full bg-[#E8EDF1] border border-[#E2E6E9] rounded-[4px] overflow-hidden">
            <Image
              src="/images/lifestyle/about-studio.webp"
              alt="Sunlit Printform workspace displaying flat desktop inkjet and laser paper printers on an oak credenza"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </EditorialImageReveal>
        </div>
      </section>

      {/* Editorial Alternating Sections */}
      <section className="pf-section bg-white border-b border-[#E2E6E9]">
        <div className="pf-container space-y-16 lg:space-y-24">
          {/* Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
                01 · Business Philosophy
              </p>
              <h2 className="pf-subheading text-[#18232D]">
                Clarity over marketing noise
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4 text-[15.5px] text-[#475569] leading-relaxed max-w-2xl">
              <p>
                Shopping for office hardware often requires decoding dozens of nearly identical
                skus, buried consumable requirements, and opaque speed claims. In this
                demonstration storefront, every model highlights practical fundamentals: print
                technology, real paper tray capacity, duplex support, and interface compatibility.
              </p>
              <p>
                All brand details, entity names, and specifications on this site currently serve as
                temporary placeholders while final client hardware lines and commercial policies are
                prepared.
              </p>
            </div>
          </div>

          {/* Product Selection Approach */}
          <div className="pt-14 border-t border-[#E2E6E9] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <EditorialImageReveal className="relative aspect-[4/3] w-full bg-[#F2F4F6] border border-[#E2E6E9] rounded-[4px] overflow-hidden">
                <Image
                  src="/images/lifestyle/home-office-workspace.webp"
                  alt="Minimalist matte-white Printform printer arranged on an oak credenza in natural morning light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </EditorialImageReveal>
            </div>
            <EditorialTextReveal className="lg:col-span-6 space-y-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D]">
                02 · Product Selection Approach
              </p>
              <h2 className="pf-section-title text-[#18232D]">
                Four categories covering real workflows
              </h2>
              <p className="text-[15.5px] text-[#475569] leading-relaxed">
                Rather than overwhelming buyers with redundant configurations, our demonstration
                catalogue organizes hardware into four clear roles: everyday desktop Inkjet models,
                fast Laser engines, high-yield Ink Tank systems, and space-saving All-in-One units.
              </p>
              <p className="text-[15px] text-[#64748B] leading-relaxed">
                Each category is structured so buyers can immediately compare monochrome versus color
                output, automatic two-sided printing, and physical dimensions before adding hardware
                to their workspace.
              </p>
            </EditorialTextReveal>
          </div>

          {/* Customer Assistance */}
          <div className="pt-14 border-t border-[#E2E6E9] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
                03 · Customer Assistance
              </p>
              <h2 className="pf-subheading text-[#18232D]">
                Direct hardware guidance
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 max-w-2xl">
              <p className="text-[15.5px] text-[#475569] leading-relaxed">
                Whether choosing a single unit for a quiet home desk or evaluating multifunction
                laser printers for a shared team room, buyers can link any product directly into our
                enquiry workflow for tailored guidance.
              </p>
              <div className="bg-[#F8F9F7] border border-[#E2E6E9] rounded-[4px] p-5 text-[14px] text-[#475569] space-y-1">
                <p className="font-medium text-[#18232D]">Placeholder Entity Details</p>
                <p>{siteConfig.company.legalName}</p>
                <p>{siteConfig.contact.address}</p>
                <p>{siteConfig.contact.hours}</p>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="primary" size="md">
                  <span>Contact & Product Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </ButtonLink>
                <ButtonLink href="/shop" variant="secondary" size="md">
                  Browse Catalogue
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
