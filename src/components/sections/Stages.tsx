"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stages } from "@/lib/content";

export default function Stages() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-stage]").forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="stages" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="micro text-accent-deep">Этапы работы</p>
        <h2 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12]">
          Как рождается проект
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 md:mt-20 lg:grid-cols-2 lg:gap-8">
          {/* Sticky narrative: индекс + слово этапа */}
          <div className="hidden lg:block">
            <div className="sticky top-32 border-l border-line pl-10 pt-2">
              <p
                className="font-display text-[clamp(6rem,10vw,11rem)] font-medium leading-none text-foreground transition-opacity duration-300"
                key={active}
              >
                {String(active + 1).padStart(2, "0")}
              </p>
              <p className="micro mt-6 text-muted">Этап</p>
              <p
                className="mt-2 font-display text-3xl italic text-accent-deep md:text-4xl"
                key={`word-${active}`}
              >
                {stages[active].word}
              </p>
              <div
                className="mt-10 h-px w-40 bg-line"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={stages.length}
                aria-valuenow={active + 1}
                aria-label="Прогресс этапов"
              >
                <div
                  className="h-px bg-accent transition-[width] duration-500 ease-out-expo"
                  style={{ width: `${((active + 1) / stages.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Шаги */}
          <ol className="flex flex-col">
            {stages.map((stage, i) => (
              <li
                key={stage.title}
                data-stage
                className={`flex min-h-[44vh] flex-col justify-center border-b border-line py-12 transition-opacity duration-500 first:border-t lg:min-h-[52vh] ${
                  active === i ? "opacity-100" : "lg:opacity-50"
                }`}
              >
                <div className="flex items-baseline gap-5">
                  <span className="micro shrink-0 text-muted" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-medium leading-tight md:text-4xl">
                      {stage.title}
                    </h3>
                    <p className="micro mt-2 text-accent-deep lg:hidden">
                      {stage.word}
                    </p>
                    <p className="mt-4 max-w-[48ch] text-pretty leading-relaxed text-foreground-soft">
                      {stage.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
