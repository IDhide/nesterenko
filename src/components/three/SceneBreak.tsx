"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const SofaScene = dynamic(() => import("@/components/three/SofaScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Перебивка «Детали»: манифест слева, 3D-сценка гостиной справа.
 * Диагональная подача: текст приподнят, сцена смещена вниз и заходит под текст.
 * Чанк three.js (~874 KB) запрашивается только когда секция приближается
 * к вьюпорту — на первый экран он не попадает.
 */
export default function SceneBreak() {
  const sceneSlot = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = sceneSlot.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden border-y border-line bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 px-6 py-12 md:px-10 md:py-16 lg:grid-cols-12 lg:gap-0">
        <div className="relative z-10 lg:col-span-5 lg:-mt-14">
          <p className="micro text-accent-deep">Детали</p>
          <p className="mt-6 max-w-[20ch] text-balance font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-medium leading-[1.15]">
            Архитектура задаёт форму.{" "}
            <span className="italic text-accent-deep">
              Детали создают настроение.
            </span>
          </p>
          <p className="mt-5 max-w-[42ch] text-pretty text-sm leading-relaxed text-foreground-soft">
            Диван, торшер, ваза с веткой: интерьер держится на пропорциях,
            а живёт за счёт маленьких точных жестов.
          </p>
        </div>

        <div
          ref={sceneSlot}
          className="mx-auto h-[240px] w-full max-w-[560px] sm:h-[320px] sm:max-w-[640px] lg:mx-0 lg:col-span-7 lg:-ml-12 lg:mt-8 lg:h-[420px] lg:max-w-none"
        >
          {near && <SofaScene />}
        </div>
      </div>
    </section>
  );
}
