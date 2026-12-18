"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO, MOTION_DURATION } from "@/lib/motion";
import { useViewportMotion } from "@/hooks/useViewportMotion";

interface EditorialImageRevealProps {
  children: ReactNode;
  className?: string;
}

export function EditorialImageReveal({
  children,
  className,
}: EditorialImageRevealProps) {
  const prefersReduced = useReducedMotion();
  const { isMobile } = useViewportMotion();

  if (prefersReduced) {
    return (
      <motion.div
        initial={false}
        animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 0 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={
        isMobile
          ? { opacity: 0.01, scale: 1.02 }
          : { opacity: 0.01, scale: 1.04, clipPath: "inset(0% 0% 5% 0%)" }
      }
      whileInView={
        isMobile
          ? { opacity: 1, scale: 1 }
          : { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }
      }
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: isMobile ? 0.55 : MOTION_DURATION.editorial,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialTextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialTextReveal({
  children,
  delay = 0.08,
  className,
}: EditorialTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const { isMobile } = useViewportMotion();

  if (prefersReduced) {
    return (
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: isMobile ? 8 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: isMobile ? 0.45 : MOTION_DURATION.reveal,
        delay: isMobile ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
