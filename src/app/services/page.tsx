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
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: "Services" }]} />

        <div className="mb-8 pb-8 border-b border-[#E2E6E9] flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
              Support Services
            </p>
            <h1 className="pf-page-title text-[#18232D]">Printer Support Services</h1>
            <p className="mt-3 text-[15.5px] text-[#64748B] leading-relaxed">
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
