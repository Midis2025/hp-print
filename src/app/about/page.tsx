import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { supportCategories } from "@/data/services";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import {
  EditorialImageReveal,
  EditorialTextReveal,
} from "@/components/motion/EditorialReveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About HP-Print, an independent printer technical support platform: our support philosophy, how our troubleshooting guidance is written and the printer issues we cover.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F8F9F7]">
      {/* Page Introduction */}
      <section className="py-10 md:py-16 border-b border-[#E2E6E9]">
        <div className="pf-container">
          <Breadcrumbs items={[{ label: "About Us" }]} />

          <div className="max-w-3xl">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-3">
              About {siteConfig.brandName} · Independent Support
            </p>
            <h1 className="pf-page-title text-[#18232D]">
              Clear printer support, explained without jargon.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] text-[#64748B] leading-relaxed">
              {siteConfig.brandName} is an independent printer technical support platform. We
              publish practical guidance for printer setup, wireless connectivity, driver
              configuration and everyday printing problems, and give people a straightforward way
              to ask for further help.
            </p>
            <p className="mt-4 text-[13.5px] text-[#475569] leading-relaxed">
              {siteConfig.independentDisclosure}
            </p>
          </div>

          <EditorialImageReveal className="mt-10 relative aspect-[16/9] lg:aspect-[21/10] w-full bg-[#E8EDF1] border border-[#E2E6E9] rounded-[4px] overflow-hidden">
            <Image
              src="/images/lifestyle/about-studio.webp"
              alt="Sunlit workspace with desktop inkjet and laser printers on an oak credenza"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </EditorialImageReveal>
        </div>
      </section>

      {/* Editorial Alternating Sections */}
      <section className="pf-section bg-white border-b border-[#E2E6E9]">
        <div className="pf-container space-y-16 lg:space-y-24">
          {/* Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
                01 · Support Philosophy
              </p>
              <h2 className="pf-subheading text-[#18232D]">
                Useful information first
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4 text-[15.5px] text-[#475569] leading-relaxed max-w-2xl">
              <p>
                Most printer problems have a short list of likely causes: a paused queue, a changed
                network address, a mismatched driver or a sheet caught in the paper path. We
                explain those causes in plain language and list the safe checks to try, so you can
                often resolve the issue yourself.
              </p>
              <p>
                Troubleshooting guidance on this site is open to read. You are never required to
                submit contact details to see basic instructions, and we do not use alarming
                warnings or claim to have detected faults on your device.
              </p>
            </div>
          </div>

          {/* Technical Guidance Approach */}
          <div className="pt-14 border-t border-[#E2E6E9] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <EditorialImageReveal className="relative aspect-[4/3] w-full bg-[#F2F4F6] border border-[#E2E6E9] rounded-[4px] overflow-hidden">
                <Image
                  src="/images/lifestyle/home-office-workspace.webp"
                  alt="Matte-white desktop printer on an oak credenza in natural morning light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </EditorialImageReveal>
            </div>
            <EditorialTextReveal className="lg:col-span-6 space-y-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D]">
                02 · Technical Guidance Approach
              </p>
              <h2 className="pf-section-title text-[#18232D]">
                Structured guides for real printer problems
              </h2>
              <p className="text-[15.5px] text-[#475569] leading-relaxed">
                Every guide follows the same order: what the problem looks like, what usually
                causes it, the safe checks to make first and the steps to work through. Where a
                procedure differs between printer models or operating systems, the guide says so.
              </p>
              <p className="text-[15px] text-[#64748B] leading-relaxed">
                We do not host printer drivers or installer files. For driver downloads and
                model-specific instructions, we point you to your printer manufacturer&apos;s
                official website.
              </p>
              <ul className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[14.5px] text-[#475569]">
                {supportCategories.map((cat) => (
                  <li key={cat.slug} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#315D7D] mt-2 shrink-0" />
                    <span>{cat.label}</span>
                  </li>
                ))}
              </ul>
            </EditorialTextReveal>
          </div>

          {/* Customer Assistance */}
          <div className="pt-14 border-t border-[#E2E6E9] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
                03 · Customer Assistance
              </p>
              <h2 className="pf-subheading text-[#18232D]">
                How to ask for help
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 max-w-2xl">
              <p className="text-[15.5px] text-[#475569] leading-relaxed">
                If a guide does not resolve the problem, describe your printer, the connected
                device and what is happening in a support request. The request form asks only for
                the details needed to understand the issue, and never for passwords, payment
                information or remote access credentials.
              </p>
              <p className="text-[15px] text-[#64748B] leading-relaxed">
                The support request backend is not yet connected, so requests submitted during
                this demonstration phase are not delivered.
              </p>
              <div className="bg-[#F8F9F7] border border-[#E2E6E9] rounded-[4px] p-5 text-[14px] text-[#475569] space-y-1">
                <p className="font-medium text-[#18232D]">
                  Placeholder Business Details (Unverified)
                </p>
                <p>{siteConfig.company.legalName}</p>
                <p>{siteConfig.contact.address}</p>
                <p>{siteConfig.contact.hours}</p>
              </div>
              <p className="text-[13.5px] text-[#475569] leading-relaxed">
                {siteConfig.independentDisclosure}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="primary" size="md">
                  <span>Contact {siteConfig.brandName}</span>
                  <ArrowRight className="w-4 h-4" />
                </ButtonLink>
                <ButtonLink href="/services" variant="secondary" size="md">
                  Browse Support Services
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
