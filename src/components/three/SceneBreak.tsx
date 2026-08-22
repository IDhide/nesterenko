"use client";

import dynamic from "next/dynamic";

const ArchScene = dynamic(() => import("@/components/three/ArchScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Перебивка «Детали»: манифест слева, 3D-натюрморт справа.
 * Диагональная подача: текст приподнят, сцена смещена вниз и заходит под текст.
 * Канвас монтируется только в браузере.
 */
export default function SceneBreak() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-12 lg:gap-0">
        <div className="relative z-10 lg:col-span-5 lg:-mt-14">
          <p className="micro text-accent-deep">Детали</p>
          <p className="mt-6 max-w-[20ch] text-balance font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-medium leading-[1.15]">
            Архитектура задаёт форму.{" "}
            <span className="italic text-accent-deep">
              Детали создают настроение.
            </span>
          </p>
          <p className="mt-5 max-w-[42ch] text-pretty text-sm leading-relaxed text-foreground-soft">
            Проём, тумба, ваза с веткой: интерьер держится на пропорциях,
            а живёт за счёт маленьких точных жестов.
          </p>
        </div>

        <div className="h-[46vh] md:h-[54vh] lg:col-span-7 lg:-ml-12 lg:mt-14 lg:h-[62vh]">
          <ArchScene />
        </div>
      </div>
    </section>
  );
}
