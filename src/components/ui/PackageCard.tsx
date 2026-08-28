"use client";

import { useState } from "react";
import PackageVisual from "@/components/ui/PackageVisual";

type Package = {
  title: string;
  essence: string;
  items: readonly string[];
};

type Props = {
  pkg: Package;
  index: number;
  featured: boolean;
  visual: "sketch" | "plan" | "blueprint" | "room";
};

/**
 * Карточка пакета услуг.
 * До lg — компактная: название и суть, состав раскрывается кнопкой «Подробнее».
 * С lg — сравнительная колонка: состав и визуал видны сразу, CTA на всю ширину.
 */
export default function PackageCard({ pkg, index, featured, visual }: Props) {
  const [open, setOpen] = useState(false);

  // До lg — раскрывашка (grid-rows), с lg детали всегда раскрыты
  const detailsClass = `grid transition-[grid-template-rows] duration-500 ease-out-expo lg:[grid-template-rows:1fr] ${
    open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"
  }`;

  const chevron = (
    <span
      aria-hidden="true"
      className={`inline-block transition-transform duration-300 ${open ? "rotate-180" : ""}`}
    >
      ↓
    </span>
  );

  const expandButton = (tone: "light" | "dark") => (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      className={`micro inline-flex items-center gap-1.5 transition-colors duration-200 lg:hidden ${
        tone === "dark"
          ? "text-parchment/70 underline decoration-parchment/30 underline-offset-4 hover:text-parchment"
          : "text-muted hover:text-accent-deep"
      }`}
    >
      {open ? "Скрыть" : "Подробнее"}
      {chevron}
    </button>
  );

  if (featured) {
    return (
      <article className="glass flex h-full flex-col rounded-2xl bg-espresso p-8 text-parchment transition-all duration-300 ease-out-expo dark:border-clay/40 dark:bg-umber md:min-h-[17rem] md:p-10 lg:z-10 lg:min-h-0 lg:-translate-y-2 lg:scale-[1.03] lg:border lg:border-clay lg:p-6 lg:shadow-[0_28px_60px_-24px_rgba(28,25,23,0.45)] lg:hover:-translate-y-3 xl:p-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <h3 className="font-display text-3xl font-medium md:text-4xl lg:text-2xl xl:text-3xl">
            {pkg.title}
          </h3>
          <span className="micro flex shrink-0 items-center gap-1.5 rounded-full bg-clay px-3 py-1 font-medium text-espresso max-sm:bg-transparent max-sm:p-0 max-sm:text-clay">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-3 w-3 max-sm:h-4 max-sm:w-4"
            >
              <path d="M12 2.5l2.92 6.03 6.58.88-4.8 4.6 1.2 6.54L12 17.45l-5.9 3.1 1.2-6.54-4.8-4.6 6.58-.88L12 2.5z" />
            </svg>
            <span className="max-sm:hidden">Популярный</span>
            <span className="sr-only sm:hidden">Популярный</span>
          </span>
        </div>
        <p className="mt-6 max-w-[44ch] text-pretty leading-relaxed text-parchment-soft lg:mt-4 lg:text-sm">
          {pkg.essence}
        </p>

        <div className={detailsClass}>
          <div className="overflow-hidden">
            <ul className="mt-8 space-y-3 border-t border-parchment/15 pt-8 lg:mt-6 lg:space-y-2.5 lg:pt-6">
              {pkg.items.map((item) => (
                <li key={item} className="flex items-baseline gap-3 text-sm text-parchment/80 lg:text-[13px]">
                  <span className="text-clay" aria-hidden="true">·</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 opacity-80 lg:mt-6">
              <PackageVisual variant={visual} tone="dark" className="mx-auto h-36 w-full lg:h-24" />
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-4 pt-8 lg:pt-6">
          {expandButton("dark")}
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-parchment px-6 py-3 text-sm font-medium text-espresso transition-all duration-200 ease-out hover:bg-cream active:scale-[0.97] lg:w-full lg:justify-center"
          >
            <span className="lg:hidden">Запросить состав</span>
            <span className="hidden lg:inline">Запросить</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-8 transition-all duration-300 ease-out-expo hover:border-accent md:min-h-[17rem] lg:min-h-0 lg:p-6 lg:hover:-translate-y-1 lg:hover:shadow-[0_20px_45px_-20px_rgba(28,25,23,0.3)] xl:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl font-medium md:text-3xl lg:text-2xl">
          {pkg.title}
        </h3>
        <span
          className="micro shrink-0 text-muted transition-colors duration-300 group-hover:text-accent lg:hidden xl:block"
          aria-hidden="true"
        >
          0{index + 1}
        </span>
      </div>
      <p className="mt-4 max-w-[48ch] text-pretty text-sm leading-relaxed text-foreground-soft lg:mt-3">
        {pkg.essence}
      </p>

      <div className={detailsClass}>
        <div className="overflow-hidden">
          {/* До lg — чипсы, с lg — сравнительный список с маркерами */}
          <ul className="mt-6 flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:space-y-2.5 lg:border-t lg:border-line lg:pt-6">
            {pkg.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line px-3 py-1 text-xs text-foreground-soft lg:flex lg:items-baseline lg:gap-2.5 lg:rounded-none lg:border-0 lg:px-0 lg:py-0 lg:text-[13px]"
              >
                <span className="hidden text-accent lg:inline" aria-hidden="true">·</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl border border-line bg-background/50 px-4 py-3 lg:px-2 lg:py-2">
            <PackageVisual variant={visual} className="h-16 w-full lg:h-14" />
          </div>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-5 lg:border-t-0 lg:pt-0">
          {expandButton("light")}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-all duration-200 hover:text-accent-deep lg:w-full lg:justify-center lg:rounded-full lg:bg-foreground lg:py-3 lg:text-background lg:hover:bg-accent-deep lg:hover:text-background"
          >
            Запросить
            <span aria-hidden="true" className="transition-transform duration-200 lg:group-hover:translate-x-0.5">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
