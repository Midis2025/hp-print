import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getFeaturedProducts, getNewArrivalProducts } from "@/data/products";
import { faqs } from "@/data/faqs";
import { HeroSection } from "@/components/home/HeroSection";
import { ServiceStrip } from "@/components/home/ServiceStrip";
import { CategoryGridSection } from "@/components/home/CategoryGridSection";
import { LifestyleFeatureSection } from "@/components/home/LifestyleFeatureSection";
import { BuyingAssistanceSection } from "@/components/home/BuyingAssistanceSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — Better Printing. Made Simple.`,
  description: siteConfig.seo.defaultDescription,
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 4);
  const newArrivals = getNewArrivalProducts().slice(0, 4);

  return (
    <>
      <HeroSection />
      <ServiceStrip />
      <CategoryGridSection />

      {/* Section 4: Featured Products */}
      <section className="pf-section bg-white border-t border-[#E2E6E9]">
        <div className="pf-container">
          <SectionHeader
            eyebrow="Selected Hardware"
            title="Featured printers"
            description="Core models across inkjet, laser, ink tank, and compact all-in-one configurations."
            actionLabel="View All Models"
            actionHref="/shop"
          />

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      <LifestyleFeatureSection />

      {/* Section 6: New Arrivals */}
      <section className="pf-section bg-[#F8F9F7]">
        <div className="pf-container">
          <SectionHeader
            eyebrow="Recent Releases · Demo"
            title="New arrivals"
            description="Newly added demonstration configurations featuring expanded paper capacity and dual-band connectivity."
            actionLabel="Browse Catalogue"
            actionHref="/shop?sort=newest"
          />

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      <BuyingAssistanceSection />

      {/* Section 8: FAQ */}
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
                Straightforward answers covering printer selection, wireless setup, and temporary
                demonstration store policies.
              </p>
              <Link
                href="/faq"
                className="mt-5 inline-block text-[14px] font-medium text-[#315D7D] hover:text-[#254861] underline underline-offset-4"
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

      <NewsletterSection />
    </>
  );
}
