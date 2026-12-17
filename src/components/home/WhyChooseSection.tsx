import { SectionHeader } from "@/components/ui/SectionHeader";

const pillars = [
  {
    index: "01",
    title: "Simple Support Process",
    description:
      "Review clear troubleshooting instructions immediately without forced registration or intrusive popups.",
  },
  {
    index: "02",
    title: "Clear Troubleshooting Guidance",
    description:
      "Step-by-step explanations covering symptoms, causes, and safe first checks across Windows and macOS.",
  },
  {
    index: "03",
    title: "Multiple Printer Support Topics",
    description:
      "Organized resources spanning setup, Wi-Fi pairing, driver compatibility, print quality, and scanning.",
  },
  {
    index: "04",
    title: "User-Friendly Experience",
    description:
      "Plain-language guidance paired with direct references to official manufacturer portals for driver files.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="pf-section bg-white border-b border-[#E2E6E9]">
      <div className="pf-container">
        <SectionHeader
          eyebrow="Platform Approach"
          title="Why Choose HP-Print"
          description="Focused on practical clarity for home users, independent studios, and small office setups."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#E2E6E9] rounded-[4px] divide-y md:divide-y-0 md:divide-x divide-[#E2E6E9] bg-[#F8F9F7]">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#315D7D]">
                  {pillar.index}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-[18px] font-semibold text-[#18232D]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14px] text-[#64748B] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
