"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { CallSupportButton } from "@/components/support/CallSupportButton";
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
              INDEPENDENT PRINTER TECHNICAL SUPPORT
            </motion.p>

            <h1 className="pf-hero-title text-[#18232D]">
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.62, delay: 0.12, ease: EASE_OUT_EXPO }}
                >
                  Printer Problems?
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.62, delay: 0.22, ease: EASE_OUT_EXPO }}
                >
                  Get Back to Printing.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-5 text-[16px] sm:text-[17px] text-[#64748B] leading-relaxed max-w-lg"
            >
              Get practical assistance with printer setup, wireless connectivity, driver
              installation and everyday printing problems. Explore troubleshooting guidance or submit
              a technical support request.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE_OUT_EXPO }}
              className="mt-8 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-5">
                <ButtonLink href="/support-request" variant="primary" size="lg" className="group">
                  <span>Get Technical Support</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
                </ButtonLink>

                <Link
                  href="#support-services"
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#18232D] hover:text-[#315D7D] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#315D7D] transition-colors duration-200"
                >
                  Explore Our Services
                </Link>
              </div>

              <div>
                <CallSupportButton size="md" />
              </div>

              <p className="text-[12.5px] text-[#64748B] leading-relaxed max-w-md">
                {siteConfig.independentDisclosure}
              </p>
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
                alt="Desktop multifunction printer positioned on a neutral studio surface"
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
