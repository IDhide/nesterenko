"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Lenis smooth scroll synced with GSAP ScrollTrigger.
 * Disabled entirely under prefers-reduced-motion.
 * Anchor links (#...) are routed through lenis.scrollTo.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Якорные переходы: ease-in-out без рывка на старте (дефолтный ease-out
    // Lenis давал мгновенный прыжок ~900px в первый кадр), длительность
    // масштабируется от расстояния
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const scrollToTarget = (target: HTMLElement | number) => {
      const targetY =
        typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
      const distance = Math.abs(targetY - window.scrollY);
      const duration = Math.min(1.6, 0.7 + distance / 6000);
      lenis.scrollTo(target, { duration, easing: easeInOutCubic });
    };

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      // #top — теперь это <body>: скроллим в ноль
      if (hash === "#top") {
        scrollToTarget(0);
        return;
      }
      // Отступ сверху задаётся scroll-mt-24 на секциях — единый источник истины
      // (Lenis учитывает scroll-margin, дублировать offset нельзя)
      scrollToTarget(target as HTMLElement);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
