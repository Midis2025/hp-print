"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, LifeBuoy } from "lucide-react";
import type { SupportService } from "@/types";

interface ServiceCardProps {
  service: SupportService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const primaryImage = service.imageGallery[0];
  const secondaryImage = service.imageGallery[1];

  return (
    <article className="group bg-white border border-[#E2E6E9] rounded-[4px] flex flex-col h-full transition-[border-color,box-shadow] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:border-[#C8D1D9] md:hover:shadow-[0_6px_20px_rgba(24,35,45,0.06)]">
      {/* Image Area — exact existing aspect & hover scale/crossfade */}
      <Link
        href={`/services/${service.slug}`}
        className="relative aspect-[4/3] w-full bg-[#F2F4F6] border-b border-[#E2E6E9] overflow-hidden block"
      >
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-5 transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-105"
        />
        {secondaryImage && (
          <Image
            src={secondaryImage.src}
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="hidden md:block object-contain p-5 opacity-0 transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:opacity-100 md:group-hover:scale-105"
          />
        )}
      </Link>

      {/* Content Area */}
      <div className="@container p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.09em] text-[#64748B] mb-1.5">
            {service.categoryLabel}
          </p>

          <h3 className="font-[family-name:var(--font-manrope)] text-[16px] sm:text-[17px] font-semibold text-[#18232D] leading-snug">
            <Link
              href={`/services/${service.slug}`}
              className="hover:text-[#315D7D] transition-colors duration-200"
            >
              {service.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-[14px] text-[#64748B] leading-relaxed">
            {service.shortDescription}
          </p>
        </div>

        {/* Support Info & Actions */}
        <div className="pt-3 border-t border-[#E2E6E9]">
          <p className="text-[13px] font-medium leading-snug text-[#18232D] mb-3.5 @max-[13.5rem]:min-h-[2.75em]">
            {service.supportScope}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/support-request?issue=${encodeURIComponent(service.slug)}`}
              className="flex-1 min-w-[7rem] h-11 md:h-9 px-3 bg-[#315D7D] hover:bg-[#254861] text-white text-[13px] font-medium rounded-[4px] inline-flex items-center justify-center gap-1.5 transition-[background-color,transform] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] whitespace-nowrap"
            >
              <LifeBuoy className="w-3.5 h-3.5 shrink-0 lg:max-xl:hidden" aria-hidden="true" />
              <span>Get Support</span>
            </Link>

            <Link
              href={`/services/${service.slug}`}
              className="h-11 md:h-9 px-3 border border-[#E2E6E9] hover:border-[#315D7D] text-[#18232D] hover:text-[#315D7D] text-[13px] font-medium rounded-[4px] inline-flex items-center justify-center gap-1 transition-colors duration-[180ms] flex-1 @[13.5rem]:flex-none whitespace-nowrap"
            >
              <span>Learn More</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
