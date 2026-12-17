"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LifeBuoy, Maximize2, X } from "lucide-react";
import type { SupportService } from "@/types";
import { cn } from "@/lib/format";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface ServiceDetailsClientProps {
  service: SupportService;
}

export function ServiceDetailsClient({ service }: ServiceDetailsClientProps) {
  const prefersReduced = useReducedMotion();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const gallery = service.imageGallery;
  const activeImage = gallery[selectedIndex] ?? gallery[0];

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (!isLightboxOpen) return;
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % gallery.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isLightboxOpen, gallery.length]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] w-full bg-[#F2F4F6] border border-[#E2E6E9] rounded-[4px] overflow-hidden group">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeImage.src}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                className="absolute inset-0"
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-contain p-6 sm:p-8"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Enlarge image"
              className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 h-9 px-3 bg-white/95 border border-[#E2E6E9] rounded-[4px] text-[12.5px] font-medium text-[#18232D] hover:border-[#315D7D] hover:text-[#315D7D] transition-[border-color,color,transform] duration-[180ms] active:scale-[0.97] cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Zoom</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {gallery.map((img, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View ${img.label}`}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative aspect-[4/3] bg-[#F2F4F6] border rounded-[4px] overflow-hidden cursor-pointer transition-[border-color,opacity,transform] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                    isSelected
                      ? "border-[#315D7D] ring-1 ring-[#315D7D] opacity-100"
                      : "border-[#E2E6E9] opacity-80 hover:opacity-100 hover:border-[#94A3B8]"
                  )}
                >
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-contain p-2.5"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Service Summary & Support Actions */}
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <Link
              href={`/services?category=${service.category}`}
              className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#315D7D] hover:underline"
            >
              {service.categoryLabel}
            </Link>
            <span className="text-[12px] font-medium text-[#64748B]">Support Service</span>
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] text-[28px] sm:text-[34px] font-semibold text-[#18232D] leading-tight">
            {service.title}
          </h1>

          <p className="mt-4 text-[15.5px] text-[#475569] leading-relaxed">
            {service.shortDescription}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E2E6E9] rounded-[4px] text-[13px] font-medium text-[#18232D]">
            <span className="w-2 h-2 rounded-full bg-[#315D7D]" aria-hidden="true" />
            <span>No form needed to read this guidance</span>
          </div>

          <dl className="mt-6 border-y border-[#E2E6E9] divide-y divide-[#E2E6E9] text-[14px]">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#64748B]">Issue Category</dt>
              <dd className="font-medium text-[#18232D] text-right">{service.categoryLabel}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#64748B]">Support Scope</dt>
              <dd className="font-medium text-[#18232D] text-right">{service.supportScope}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#64748B]">Operating Systems</dt>
              <dd className="font-medium text-[#18232D] text-right">
                {service.operatingSystems.join(", ")}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#64748B]">Guidance Included</dt>
              <dd className="font-medium text-[#18232D] text-right">
                {service.troubleshootingSteps.length} troubleshooting steps
              </dd>
            </div>
          </dl>

          <div className="mt-6 space-y-3">
            <ButtonLink
              href={`/support-request?issue=${encodeURIComponent(service.slug)}`}
              variant="primary"
              size="lg"
              className="w-full"
            >
              <LifeBuoy className="w-4 h-4" />
              <span>Get Support</span>
            </ButtonLink>

            <ButtonLink href="#troubleshooting-steps" variant="secondary" size="md" className="w-full">
              View Troubleshooting Steps
            </ButtonLink>
          </div>

          <p className="mt-5 text-[12.5px] text-[#64748B] leading-relaxed">
            {siteConfig.independentDisclosure}
          </p>
        </div>
      </div>

      {/* Accessible Image Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${service.title} enlarged gallery`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="fixed inset-0 bg-[#18232D]/80"
              onClick={() => setIsLightboxOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-4xl bg-white border border-[#E2E6E9] rounded-[4px] overflow-hidden"
            >
              <div className="px-5 py-3.5 border-b border-[#E2E6E9] flex items-center justify-between">
                <p className="text-[14px] font-medium text-[#18232D]">
                  {service.title} — {activeImage.label}
                </p>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close image zoom"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-[4px] text-[#64748B] hover:text-[#18232D] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full bg-[#F2F4F6]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeImage.src}
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      sizes="90vw"
                      className="object-contain p-6"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="px-5 py-3 border-t border-[#E2E6E9] bg-white flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {gallery.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={cn(
                        "px-3 py-1.5 text-[12.5px] font-medium rounded-[4px] border transition-colors duration-[180ms] cursor-pointer",
                        idx === selectedIndex
                          ? "border-[#315D7D] bg-[#E8EDF1] text-[#18232D]"
                          : "border-[#E2E6E9] text-[#64748B] hover:text-[#18232D]"
                      )}
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
                <span className="text-[12px] text-[#64748B] hidden sm:inline">
                  Use Left/Right arrows or Esc to close
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
