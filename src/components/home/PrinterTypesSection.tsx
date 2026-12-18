import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { printerTypes } from "@/data/printer-types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

export function PrinterTypesSection() {
  return (
    <section className="pf-section bg-white border-t border-[#E2E6E9]">
      <div className="pf-container">
        <SectionHeader
          eyebrow="Supported Hardware Architecture"
          title="Support for Different Printing Needs"
          description="Guidance structured around the everyday desktop, office, wireless, inkjet, laser, and multifunction devices people rely on."
          actionLabel="View Printer Setup Guide"
          actionHref="/printer-setup"
        />

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {printerTypes.map((type) => (
            <Link
              key={type.id}
              href={type.href}
              className="group bg-[#F8F9F7] border border-[#E2E6E9] rounded-[4px] overflow-hidden flex flex-col h-full transition-[border-color,box-shadow] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:border-[#315D7D] md:hover:shadow-[0_6px_20px_rgba(24,35,45,0.05)]"
            >
              <div className="relative aspect-[4/3] w-full bg-[#F2F4F6] border-b border-[#E2E6E9] overflow-hidden">
                <Image
                  src={type.image}
                  alt={type.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-5 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                <div>
                  <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D] md:group-hover:text-[#315D7D] transition-colors duration-200">
                    {type.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#64748B] leading-relaxed">
                    {type.description}
                  </p>
                </div>

                <div className="flex items-start justify-between pt-3 border-t border-[#E2E6E9] text-[13px] font-medium text-[#18232D] md:group-hover:text-[#315D7D] transition-colors duration-200">
                  <span className="pr-3 leading-snug">{type.commonFocus}</span>
                  <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 transition-transform duration-200 md:group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
