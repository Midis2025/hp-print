"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT_EXPO, MOTION_DURATION, VIEWPORT_ONCE } from "@/lib/motion";
import { useViewportMotion } from "@/hooks/useViewportMotion";

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGrid({ children, className }: StaggerGridProps) {
  const prefersReduced = useReducedMotion();
  const { revealY, staggerDelay } = useViewportMotion();

  const items = Children.toArray(children);

  // Same markup as the animated version, already in its final state.
  if (prefersReduced) {
    return (
      <motion.div className={className}>
        {items.map((child, index) => (
          <motion.div
            key={(child as { key?: string | number })?.key ?? index}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0 }}
            className="h-full"
          >
            {child}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {items.map((child, index) => (
        <motion.div
          key={(child as { key?: string | number })?.key ?? index}
          variants={{
            hidden: { opacity: 0, y: revealY },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: MOTION_DURATION.reveal,
                ease: EASE_OUT_EXPO,
              },
            },
          }}
          className="h-full"
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
