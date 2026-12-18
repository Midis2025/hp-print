"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerColumns } from "@/config/navigation";
import { useConsentStore } from "@/store/consentStore";
import { TollFreeContact } from "@/components/support/TollFreeContact";

export function Footer() {
  const openModal = useConsentStore((s) => s.openModal);

  return (
    <footer className="bg-[#18232D] text-[#D1D8DF] border-t border-[#263442]">
      <div className="pf-container py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Independent Service Disclosure Column */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link href="/" className="inline-flex items-center min-h-11 mb-2">
              <span className="font-[family-name:var(--font-manrope)] text-[20px] font-bold tracking-[-0.025em] text-white">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-[#9FB0C0] max-w-sm">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-[13px] leading-relaxed text-[#B6C3D0] max-w-sm">
              {siteConfig.independentDisclosure}
            </p>
            <div className="mt-5 pt-5 border-t border-[#2A3947] space-y-1.5 text-[13px] text-[#9FB0C0]">
              <p className="text-white font-medium text-[13px]">Support Contact Placeholders</p>
              <p>{siteConfig.contact.email}</p>
              <TollFreeContact variant="footer" />
            </div>
          </div>

          {/* Support Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">
              Support Services
            </h3>
            <ul className="space-y-0.5 text-[14px]">
              {footerColumns.supportServices.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 md:py-1 text-[#9FB0C0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Issues */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">
              Common Issues
            </h3>
            <ul className="space-y-0.5 text-[14px]">
              {footerColumns.commonIssues.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 md:py-1 text-[#9FB0C0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">
              Company &amp; Legal
            </h3>
            <ul className="space-y-0.5 text-[14px]">
              {footerColumns.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 md:py-1 text-[#9FB0C0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {footerColumns.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 md:py-1 text-[#9FB0C0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-block py-2 md:py-1 text-[#9FB0C0] hover:text-white transition-colors underline underline-offset-4 cursor-pointer text-left"
                >
                  Manage Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Baseline */}
        <div className="mt-10 md:mt-12 pt-6 border-t border-[#2A3947] flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-[13px] text-[#8FA0B0]">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. Independent printer technical
            support platform (Demo).
          </p>
          <p>
            Placeholder content &amp; draft legal notices pending client approval
          </p>
        </div>
      </div>
    </footer>
  );
}
