"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import SwitchToggle from "@/components/ui/SwitchToggle";

/**
 * Изолированный блок «День / Ночь»: смена времени суток внутри блока
 * не затрагивает глобальную тему сайта. Ночной слой наезжает справа
 * налево через clip-path — эффект резко задёрнутых штор.
 */
export default function DayNightScene() {
  const nightLayer = useRef<HTMLDivElement>(null);
  const [night, setNight] = useState(false);

  const toggle = () => {
    const el = nightLayer.current;
    if (!el) return;
    const next = !night;
    setNight(next);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(el, {
      clipPath: next ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)",
      duration: reduced ? 0 : 1.2,
      ease: "power3.inOut",
      overwrite: true,
    });
  };

  return (
    <section className="py-16 md:py-24" aria-label="Сценарии света: день и ночь">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="micro text-accent-deep">Сценарии света</p>
        <h2 className="mt-4 max-w-[20ch] text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12]">
          Один интерьер, два времени суток
        </h2>

        {/* На мобильной кадр выше (4/3), на десктопе — исходная панорама */}
        <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-2xl bg-surface sm:aspect-[752/416]">
          {/* Слой 1: день (всегда активен) */}
          <Image
            src="/images/daynight-day.jpg"
            alt="Гостиная днём: солнечный свет через шторы"
            fill
            sizes="(min-width: 1152px) 1100px, 100vw"
            className="object-cover"
          />

          {/* Слой 2: ночь, по умолчанию полностью сдвинут вправо */}
          <div
            ref={nightLayer}
            className="absolute inset-0"
            style={{ clipPath: "inset(0% 0% 0% 100%)" }}
          >
            <Image
              src="/images/daynight-night.jpg"
              alt="Та же гостиная вечером: включены бра и акцентный свет"
              fill
              sizes="(min-width: 1152px) 1100px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Слой 3: интерфейс. На мобильной — компактно: подпись-чип сверху,
              выключатель в углу, будто висит на стене интерьера */}
          <span className="micro absolute left-3 top-3 rounded-full border border-parchment/20 bg-espresso/30 px-3 py-1.5 text-cream/90 backdrop-blur-md sm:hidden">
            {night ? "Вечерний сценарий" : "Дневной сценарий"}
          </span>
          <div className="absolute bottom-3 right-3 flex items-center gap-3 rounded-full border border-parchment/20 bg-parchment/10 p-2 backdrop-blur-md sm:bottom-5 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:gap-4 sm:px-5 sm:py-3">
            <span className="micro hidden whitespace-nowrap text-cream/90 sm:inline">
              {night ? "Вечерний сценарий" : "Дневной сценарий"}
            </span>
            <SwitchToggle night={night} onToggle={toggle} />
          </div>
        </div>
      </div>
    </section>
  );
}
