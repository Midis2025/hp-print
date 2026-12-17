import { Suspense } from "react";
import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SupportRequestForm } from "@/components/forms/SupportRequestForm";

export const metadata: Metadata = {
  title: "Technical Support Request",
  description:
    "Describe your printer, connected device and the problem you are experiencing to prepare an independent technical support request.",
};

export default function SupportRequestPage() {
  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: "Support Request" }]} />

        <div className="mb-8 pb-6 border-b border-[#E2E6E9]">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
            Technical Support
          </p>
          <h1 className="pf-page-title text-[#18232D]">Technical Support Request</h1>
        </div>

        {/* Explicit Demo Disclaimer */}
        <div className="mb-8 p-4 sm:p-5 bg-[#E8EDF1] border border-[#CBD5E1] rounded-[4px] flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#315D7D] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-[13.5px] text-[#18232D] leading-relaxed">
            <p className="font-semibold">Demonstration Form: Requests Are Not Delivered Yet</p>
            <p className="text-[#475569] mt-0.5">
              This form checks your entries in the browser to preview the future support flow. No
              support backend is connected, so nothing you enter is sent, stored or reviewed.
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="py-10 text-[14px] text-[#64748B]">Loading support request form...</div>
          }
        >
          <SupportRequestForm />
        </Suspense>
      </div>
    </div>
  );
}
