"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[#F8F9F7] border-b border-[#E2E6E9]">
      <div className="pf-container py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 xl:col-span-5">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: EASE_OUT_EXPO }}
              className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-4"
            >
              Printform Hardware Series · Demo
            </motion.p>

            <h1 className="pf-hero-title text-[#18232D]">
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.62, delay: 0.12, ease: EASE_OUT_EXPO }}
                >
                  Better printing.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.62, delay: 0.22, ease: EASE_OUT_EXPO }}
                >
                  Made simple.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-5 text-[16px] sm:text-[17px] text-[#64748B] leading-relaxed max-w-lg"
            >
              Quiet, thoughtfully engineered inkjet, laser, ink tank, and multifunction printers
              designed to sit naturally inside modern home offices and structured workspaces.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <ButtonLink href="/shop" variant="primary" size="lg" className="group">
                <span>Explore Printers</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
              </ButtonLink>

              <Link
                href="#buying-assistance"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#18232D] hover:text-[#315D7D] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#315D7D] transition-colors duration-200"
              >
                Find the Right Printer
              </Link>
            </motion.div>
          </div>

          {/* Right Product Photography Column */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.01, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="relative aspect-[4/3] w-full bg-[#F1F3F1] border border-[#E2E6E9] rounded-[4px] overflow-hidden"
            >
              <Image
                src="/images/hero/hero-printer.webp"
                alt="Printform minimalist matte-white desktop all-in-one printer in studio lighting"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
