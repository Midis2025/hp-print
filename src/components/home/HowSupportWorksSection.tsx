import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";

const supportSteps = [
  {
    step: "Step 01",
    title: "Describe Your Issue",
    description:
      "Tell us about your printer, connected device and the technical problem you are experiencing.",
  },
  {
    step: "Step 02",
    title: "Submit a Support Request",
    description:
      "Provide the necessary contact information and a short description of your issue.",
  },
  {
    step: "Step 03",
    title: "Request Review",
    description:
      "Your request can be reviewed by the support team once the service backend is operational.",
  },
];

export function HowSupportWorksSection() {
  return (
    <section className="pf-section bg-[#F8F9F7] border-t border-[#E2E6E9]">
      <div className="pf-container">
        <SectionHeader
          eyebrow="Support Process"
          title="Getting Technical Support Is Simple"
          description="Follow self-guided troubleshooting resources anytime, or prepare a structured support request for review."
          actionLabel="Start a Support Request"
          actionHref="/support-request"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#E2E6E9] rounded-[4px] divide-y md:divide-y-0 md:divide-x divide-[#E2E6E9] bg-white">
          {supportSteps.map((item) => (
            <div key={item.step} className="p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#315D7D]">
                  {item.step}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-[19px] font-semibold text-[#18232D]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] text-[#64748B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white border border-[#E2E6E9] rounded-[4px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h3 className="font-[family-name:var(--font-manrope)] text-[18px] font-semibold text-[#18232D]">
              Ready to share your printer details?
            </h3>
            <p className="mt-1 text-[14px] text-[#64748B]">
              Include your printer brand, operating system, and connection method (demonstration workflow).
            </p>
          </div>
          <ButtonLink href="/support-request" variant="primary" size="md">
            <span>Start a Support Request</span>
            <ArrowRight className="w-4 h-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
