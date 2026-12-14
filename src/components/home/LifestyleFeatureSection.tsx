import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import {
  EditorialImageReveal,
  EditorialTextReveal,
} from "@/components/motion/EditorialReveal";

export function LifestyleFeatureSection() {
  return (
    <section className="bg-[#E8EDF1] border-y border-[#E2E6E9]">
      <div className="pf-container py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <EditorialImageReveal className="relative aspect-[16/10] w-full bg-[#DCE2E7] border border-[#D4DBE1] rounded-[4px] overflow-hidden">
              <Image
                src="/images/lifestyle/home-office-workspace.webp"
                alt="Minimalist matte-white Printform printer positioned neatly on a sunlit oak credenza in a home studio"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </EditorialImageReveal>
          </div>

          <EditorialTextReveal className="lg:col-span-5">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-3">
              Built for Calm Workspaces
            </p>
            <h2 className="pf-section-title text-[#18232D]">
              Designed for the way you work.
            </h2>
            <p className="mt-4 text-[15.5px] text-[#475569] leading-relaxed">
              Most office hardware demands attention with glossy plastics and blinking indicators.
              Every model in our demonstration lineup focuses on enclosed paper paths, muted matte
              finishes, and predictable wireless connectivity that disappears into your desk routine.
            </p>
            <p className="mt-3 text-[15px] text-[#64748B] leading-relaxed">
              Whether printing architectural layouts, client briefs, or multi-page tax packets,
              explore compact and workgroup hardware matched to real workspace footprints.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/shop/category/all-in-one-printers" variant="primary" size="md">
                <span>Discover All-in-One Series</span>
                <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <ButtonLink href="/about" variant="secondary" size="md">
                Our Approach
              </ButtonLink>
            </div>
          </EditorialTextReveal>
        </div>
      </div>
    </section>
  );
}
