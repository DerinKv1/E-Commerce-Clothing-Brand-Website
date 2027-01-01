"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Sole smooth-scroll engine (Lenis) synced to GSAP ScrollTrigger.
 * Bypassed completely when prefers-reduced-motion: reduce is active.
 */
export function SmoothScrollProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    const destroy = () => {
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
        rafCallback = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    const setup = () => {
      destroy();
      if (mediaQuery.matches) {
        ScrollTrigger.refresh();
        return;
      }

      const instance = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
        prevent: (node) => Boolean(node.closest("dialog[open], [data-lenis-prevent]")),
      });

      lenis = instance;
      instance.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        instance.raf(time * 1000);
      };

      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    };

    setup();

    const handleChange = () => setup();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      destroy();
    };
  }, []);

  // Refresh ScrollTrigger measurements whenever the route changes.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
