"use client";

import { useEffect, useState } from "react";

interface ViewportMotion {
  isMobile: boolean;
  revealY: number;
  staggerDelay: number;
}

export function useViewportMotion(): ViewportMotion {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return {
    isMobile,
    revealY: isMobile ? 8 : 16,
    staggerDelay: isMobile ? 0.04 : 0.07,
  };
}
