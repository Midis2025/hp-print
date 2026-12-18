import { Suspense } from "react";
import type { Metadata } from "next";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServicesCatalogueClient } from "@/components/services/ServicesCatalogueClient";

export const metadata: Metadata = {
  title: "Printer Support Services",
  description:
    "Browse independent printer support services covering setup, wireless connectivity, drivers, printing errors, scanning and print quality.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F8F9F7] pf-page">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: "Services" }]} />

        <div className="pf-page-header">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
              Support Services
            </p>
            <h1 className="pf-page-title text-[#18232D]">Printer Support Services</h1>
            <p className="mt-3 text-[16px] text-[#64748B] leading-relaxed">
              Search or filter {services.length} support topics by issue type. Every service page
              includes troubleshooting steps you can try before requesting further assistance.
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="py-12 text-[14px] text-[#64748B]">Loading support services...</div>
          }
        >
          <ServicesCatalogueClient allServices={services} />
        </Suspense>
      </div>
    </div>
  );
}
