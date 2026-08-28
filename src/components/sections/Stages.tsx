"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stages } from "@/lib/content";
import StageVisual from "@/components/ui/StageVisual";

type Stage = { word: string; title: string; text: string };

export default function Stages({ list }: { list?: Stage[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // Этапы из админки (SiteSettings); по умолчанию — статика
  const items: readonly Stage[] = list && list.length > 0 ? list : stages;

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

  // Draw-анимация чертежей запускается, когда они попадают в вьюпорт.
  // Зависим от active: при смене этапа липкая карточка монтирует новый SVG
  // (key={active}), его контейнер наблюдается заново и сразу получает класс.
  useEffect(() => {
    const els = root.current?.querySelectorAll(".stage-visual:not(.is-inview)");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [active]);

  return (
    <section ref={root} id="stages" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="micro text-accent-deep">Этапы работы</p>
        <h2 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12]">
          Как рождается проект
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 lg:grid-cols-2 lg:gap-8">
          {/* Sticky narrative: мини-презентация этапа — номер, слово, чертёж */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="rounded-2xl border border-line bg-surface p-8">
                <div className="flex items-start justify-between gap-4">
                  <p
                    className="font-display text-7xl font-medium leading-none text-foreground transition-opacity duration-300"
                    key={active}
                  >
                    {String(active + 1).padStart(2, "0")}
                  </p>
                  <p className="micro pt-2 text-muted">
                    Этап {String(active + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </p>
                </div>
                <p
                  className="mt-4 font-display text-3xl italic text-accent-deep"
                  key={`word-${active}`}
                >
                  {items[active].word}
                </p>
                <div className="stage-visual mt-6 overflow-hidden rounded-xl border border-line bg-background px-6 py-4 text-foreground">
                  <StageVisual
                    key={active}
                    stage={active % 5}
                    className="aspect-[3/2] w-full"
                  />
                </div>
                <div
                  className="mt-6 h-px w-full bg-line"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={items.length}
                  aria-valuenow={active + 1}
                  aria-label="Прогресс этапов"
                >
                  <div
                    className="h-px bg-accent transition-[width] duration-500 ease-out-expo"
                    style={{ width: `${((active + 1) / items.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Шаги */}
          <ol className="flex flex-col">
            {items.map((stage, i) => (
              <li
                key={stage.title}
                data-stage
                className={`flex min-h-[36vh] flex-col justify-center border-b border-line py-10 transition-opacity duration-500 first:border-t lg:min-h-[38vh] ${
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
                    {/* На мобильных и планшетах чертёж этапа — внутри пункта списка */}
                    <div className="stage-visual mt-5 max-w-md rounded-xl border border-line bg-surface px-4 py-3 text-foreground lg:hidden">
                      <StageVisual stage={i % 5} className="h-24 w-full" />
                    </div>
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
