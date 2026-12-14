import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

export function CategoryGridSection() {
  return (
    <section className="pf-section bg-[#F8F9F7]">
      <div className="pf-container">
        <SectionHeader
          eyebrow="Hardware Architecture"
          title="Shop by category"
          description="Four focused printer families spanning everyday home documents, high-speed monochrome laser, refillable ink tanks, and integrated multifunction workflows."
          actionLabel="Explore Full Catalogue"
          actionHref="/shop"
        />

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop/category/${cat.slug}`}
              className="group bg-white border border-[#E2E6E9] rounded-[4px] overflow-hidden flex flex-col h-full transition-[border-color,box-shadow] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:border-[#315D7D] md:hover:shadow-[0_6px_20px_rgba(24,35,45,0.05)]"
            >
              <div className="relative aspect-[4/3] w-full bg-[#F2F4F6] border-b border-[#E2E6E9] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-4 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D] md:group-hover:text-[#315D7D] transition-colors duration-200">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#64748B] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E2E6E9] text-[13px] font-medium text-[#18232D] md:group-hover:text-[#315D7D] transition-colors duration-200">
                  <span>Browse {cat.shortName}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 md:group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
