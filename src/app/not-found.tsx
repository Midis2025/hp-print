import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="bg-[#F8F9F7] py-20 md:py-28">
      <div className="pf-container">
        <div className="max-w-xl bg-white border border-[#E2E6E9] rounded-[4px] p-8 sm:p-12">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
            Error 404
          </p>
          <h1 className="pf-page-title text-[#18232D]">Page not found</h1>
          <p className="mt-4 text-[15.5px] text-[#64748B] leading-relaxed">
            The printer model, category, or document URL you requested does not exist in this
            demonstration storefront.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="primary" size="md">
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </ButtonLink>
            <ButtonLink href="/shop" variant="secondary" size="md">
              Browse Catalogue
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
