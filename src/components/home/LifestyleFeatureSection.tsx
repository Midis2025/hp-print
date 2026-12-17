import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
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
                alt="Desktop printer positioned on a sunlit home office credenza beside clean stacks of paper"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </EditorialImageReveal>
          </div>

          <EditorialTextReveal className="lg:col-span-5">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-3">
              About {siteConfig.brandName}
            </p>
            <h2 className="pf-section-title text-[#18232D]">
              Making Printer Support Simpler
            </h2>
            <p className="mt-4 text-[15.5px] text-[#475569] leading-relaxed">
              HP-Print is an independent printer technical support platform focused on making
              printer-related problems easier to understand. Our support resources cover printer
              installation, wireless connectivity, driver configuration, printing errors and
              scanning issues.
            </p>
            <p className="mt-3 text-[15px] text-[#64748B] leading-relaxed">
              Our objective is to provide clear troubleshooting information and a straightforward
              way for users to request further assistance.
            </p>
            <p className="mt-3 text-[12.5px] text-[#475569] leading-relaxed">
              {siteConfig.independentDisclosure}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/about" variant="primary" size="md">
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary" size="md">
                Explore Services
              </ButtonLink>
            </div>
          </EditorialTextReveal>
        </div>
      </div>
    </section>
  );
}
