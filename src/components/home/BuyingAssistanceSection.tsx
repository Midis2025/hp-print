import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";

const guidanceColumns = [
  {
    useCase: "Home Printing",
    recommended: "Inkjet Printers",
    href: "/shop/category/inkjet-printers",
    summary:
      "Ideal for households printing occasional boarding passes, school assignments, and color flyers where compact storage matters.",
    specHint: "14–18 ppm · Compact rear or enclosed trays",
  },
  {
    useCase: "Office Printing",
    recommended: "Laser Printers",
    href: "/shop/category/laser-printers",
    summary:
      "Engineered for brisk monochrome correspondence, legal contracts, and shared teams needing instant wake-up and dry toner durability.",
    specHint: "26–40 ppm · High-capacity paper cassettes",
  },
  {
    useCase: "High-Volume Printing",
    recommended: "Ink Tank Printers",
    href: "/shop/category/ink-tank-printers",
    summary:
      "Built around visible refillable reservoirs to support frequent color charts, brochures, and educational packets without cartridge waste.",
    specHint: "Keyed bottle refills · Sustained color volume",
  },
  {
    useCase: "Multifunction Printing",
    recommended: "All-in-One Printers",
    href: "/shop/category/all-in-one-printers",
    summary:
      "Unifies flatbed scanning, automatic document feeders, and duplex copying for independent desks and hybrid workspaces.",
    specHint: "Print, scan & copy · Optional 50-sheet ADF",
  },
];

export function BuyingAssistanceSection() {
  return (
    <section
      id="buying-assistance"
      className="pf-section bg-white border-y border-[#E2E6E9]"
    >
      <div className="pf-container">
        <SectionHeader
          eyebrow="Selection Guide"
          title="Printer buying assistance"
          description="Match hardware capabilities to your monthly page volume, paper handling, and workspace constraints."
          actionLabel="Request Hardware Advice"
          actionHref="/contact"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#E2E6E9] rounded-[4px] divide-y md:divide-y-0 md:divide-x divide-[#E2E6E9] bg-[#F8F9F7]">
          {guidanceColumns.map((col, idx) => (
            <div key={col.useCase} className="p-6 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#64748B]">
                  0{idx + 1} · {col.recommended}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D]">
                  {col.useCase}
                </h3>
                <p className="mt-3 text-[14px] text-[#64748B] leading-relaxed">
                  {col.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E6E9]">
                <p className="text-[12.5px] font-medium text-[#18232D] mb-3">
                  {col.specHint}
                </p>
                <Link
                  href={col.href}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#315D7D] hover:text-[#254861] transition-colors"
                >
                  <span>View {col.recommended}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#F8F9F7] border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h3 className="font-[family-name:var(--font-manrope)] text-[18px] font-semibold text-[#18232D]">
              Need help specifying printers for a team or studio?
            </h3>
            <p className="mt-1 text-[14px] text-[#64748B]">
              Use our enquiry form to test product-specific or multi-unit consultation workflows (demonstration mode).
            </p>
          </div>
          <ButtonLink href="/contact" variant="primary" size="md">
            <span>Go to Enquiry Form</span>
            <ArrowRight className="w-4 h-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
