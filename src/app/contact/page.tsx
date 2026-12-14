import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Contact Printform or submit a product-specific printer enquiry through our demonstration interface.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: "Contact" }]} />

        <div className="mb-10 pb-8 border-b border-[#E2E6E9] max-w-2xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
            Enquiry & Assistance
          </p>
          <h1 className="pf-page-title text-[#18232D]">Contact Printform</h1>
          <p className="mt-3 text-[15.5px] text-[#64748B] leading-relaxed">
            Questions about choosing between inkjet, laser, or ink tank systems? Use the enquiry
            form below to test product-specific or general consultation routing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Temporary Contact Details */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-6 space-y-5">
              <div>
                <h2 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D]">
                  Placeholder Contact Details
                </h2>
                <p className="mt-1 text-[13px] text-[#64748B]">
                  Temporary company details pending final client onboarding.
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-[#E2E6E9] text-[14px]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#315D7D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#18232D]">General & Sales</p>
                    <p className="text-[#64748B]">{siteConfig.contact.email}</p>
                    <p className="text-[#64748B]">{siteConfig.contact.supportEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#315D7D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#18232D]">Telephone (Placeholder)</p>
                    <p className="text-[#64748B]">{siteConfig.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#315D7D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#18232D]">Support Hours</p>
                    <p className="text-[#64748B]">{siteConfig.contact.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#315D7D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#18232D]">Office Address</p>
                    <p className="text-[#64748B]">{siteConfig.contact.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-8 text-[14px] text-[#64748B]">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactEnquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
