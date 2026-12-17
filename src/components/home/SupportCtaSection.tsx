import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";

export function SupportCtaSection() {
  return (
    <section className="pf-section bg-[#E8EDF1] border-t border-[#E2E6E9]">
      <div className="pf-container">
        <div className="max-w-3xl mx-auto bg-white border border-[#E2E6E9] rounded-[4px] p-7 sm:p-10">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
            Technical Support Request
          </p>
          <h2 className="pf-subheading text-[#18232D]">
            Need Assistance With Your Printer?
          </h2>
          <p className="mt-2.5 text-[15px] text-[#64748B] leading-relaxed">
            Tell us about the issue you are experiencing and explore the available support options.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/support-request" variant="primary" size="lg">
              <span>Request Technical Support</span>
              <ArrowRight className="w-4 h-4" />
            </ButtonLink>
            <ButtonLink href="/troubleshooting" variant="secondary" size="lg">
              Browse Troubleshooting Guides
            </ButtonLink>
          </div>

          <p className="mt-5 pt-4 border-t border-[#E2E6E9] text-[12.5px] text-[#64748B] leading-relaxed">
            {siteConfig.independentDisclosure}
          </p>
        </div>
      </div>
    </section>
  );
}
