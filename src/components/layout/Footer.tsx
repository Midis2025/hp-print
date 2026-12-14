"use client";

import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { footerColumns } from "@/config/navigation";
import { useConsentStore } from "@/store/consentStore";

export function Footer() {
  const openModal = useConsentStore((s) => s.openModal);

  return (
    <footer className="bg-[#18232D] text-[#D1D8DF] border-t border-[#263442]">
      <div className="pf-container py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Demo Contact Column */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <Image
                src="/images/brand/printform-logo.svg"
                alt=""
                width={24}
                height={24}
                className="brightness-0 invert"
              />
              <span className="font-[family-name:var(--font-manrope)] text-[19px] font-semibold tracking-[-0.02em] text-white">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-[#9FB0C0] max-w-sm">
              {siteConfig.tagline}
            </p>
            <div className="mt-6 pt-5 border-t border-[#2A3947] space-y-1.5 text-[13px] text-[#9FB0C0]">
              <p className="text-white font-medium text-[13px]">Contact Placeholders</p>
              <p>{siteConfig.contact.email}</p>
              <p>{siteConfig.contact.phone}</p>
              <p>{siteConfig.contact.address}</p>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">
              Printers
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {footerColumns.categories.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#9FB0C0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">
              Company & Support
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {footerColumns.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#9FB0C0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Preferences */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">
              Policies (Draft)
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {footerColumns.policies.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#9FB0C0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openModal}
                  className="text-[#9FB0C0] hover:text-white transition-colors underline underline-offset-4 cursor-pointer text-left"
                >
                  Manage Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Baseline */}
        <div className="mt-12 pt-7 border-t border-[#2A3947] flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-[12.5px] text-[#8FA0B0]">
          <p>
            © {new Date().getFullYear()} {siteConfig.company.legalName}. All dummy content subject to client approval.
          </p>
          <p>
            Demonstration Storefront · Currency: {siteConfig.currency} · No live transactions
          </p>
        </div>
      </div>
    </footer>
  );
}
