import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { ButtonLink } from "@/components/ui/Button";
import { TollFreeContact } from "@/components/support/TollFreeContact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact HP-Print, an independent printer support service, with a general question or a printer support enquiry.",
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
          <h1 className="pf-page-title text-[#18232D]">Contact {siteConfig.brandName}</h1>
          <p className="mt-3 text-[15.5px] text-[#64748B] leading-relaxed">
            Send a general question or a short printer support enquiry using the form below. For
            a specific fault, the technical support request form collects the right details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Temporary Contact Details */}
          <aside className="lg:col-span-4 space-y-6">
            <TollFreeContact variant="contact" />

            <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-6 space-y-5">
              <div>
                <h2 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D]">
                  Placeholder Contact Details
                </h2>
                <p className="mt-1 text-[13px] text-[#64748B]">
                  Unverified placeholders. Do not use these details to reach us until the client
                  confirms them.
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-[#E2E6E9] text-[14px]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#315D7D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#18232D]">Email (Placeholder)</p>
                    <p className="text-[#64748B] break-all">{siteConfig.contact.generalEmail}</p>
                    <p className="text-[#64748B] break-all">{siteConfig.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#315D7D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#18232D]">Support Hours (Placeholder)</p>
                    <p className="text-[#64748B]">{siteConfig.contact.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#315D7D] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#18232D]">Business Address (Placeholder)</p>
                    <p className="text-[#64748B]">{siteConfig.contact.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E2E6E9] rounded-[4px] p-6">
              <h2 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D]">
                Have a specific printer fault?
              </h2>
              <p className="mt-1.5 text-[13.5px] text-[#64748B] leading-relaxed">
                The support request form asks for your printer, operating system and connection
                type so the issue can be understood properly.
              </p>
              <div className="mt-4">
                <ButtonLink href="/support-request" variant="primary" size="md" className="w-full">
                  <span>Technical Support Request</span>
                  <ArrowRight className="w-4 h-4" />
                </ButtonLink>
              </div>
              <p className="mt-4 pt-4 border-t border-[#E2E6E9] text-[12.5px] text-[#64748B] leading-relaxed">
                {siteConfig.independentDisclosure}
              </p>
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
