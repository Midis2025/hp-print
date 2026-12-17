import type { Metadata } from "next";
import { troubleshootingGuides } from "@/data/troubleshooting";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TroubleshootingCatalogueClient } from "@/components/troubleshooting/TroubleshootingCatalogueClient";
import { SupportCtaSection } from "@/components/home/SupportCtaSection";

export const metadata: Metadata = {
  title: "Printer Troubleshooting Guides",
  description:
    "Searchable printer troubleshooting guides for offline printers, Wi-Fi failures, paper jams, print queue problems, driver errors, scanner errors and poor print quality.",
};

export default function TroubleshootingPage() {
  return (
    <>
      <div className="bg-[#F8F9F7] py-10 md:py-14">
        <div className="pf-container">
          <Breadcrumbs items={[{ label: "Troubleshooting" }]} />

          <div className="mb-8 pb-8 border-b border-[#E2E6E9] max-w-2xl">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
              Troubleshooting Guides
            </p>
            <h1 className="pf-page-title text-[#18232D]">Printer Troubleshooting</h1>
            <p className="mt-3 text-[15.5px] text-[#64748B] leading-relaxed">
              Step-by-step guidance for common printer problems. Each guide lists the symptoms,
              likely causes and safe checks to try first. These are general instructions:{" "}
              {siteConfig.brandName} cannot see or test your device, so follow your printer
              manufacturer&apos;s documentation where the steps differ.
            </p>
          </div>

          <TroubleshootingCatalogueClient guides={troubleshootingGuides} />
        </div>
      </div>

      <SupportCtaSection />
    </>
  );
}
