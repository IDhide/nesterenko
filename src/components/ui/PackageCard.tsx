"use client";

import { useState } from "react";
import PackageVisual from "@/components/ui/PackageVisual";

type Package = {
  title: string;
  essence: string;
  price: string;
  duration: string;
  items: readonly string[];
};

type Props = {
  pkg: Package;
  index: number;
  featured: boolean;
  visual: "sketch" | "plan" | "blueprint" | "room";
};

/**
 * Карточка пакета услуг. По умолчанию компактная: название, суть, цена и срок.
 * Состав и визуал раскрываются кнопкой «Подробнее» (плавно, grid-rows).
 */
export default function PackageCard({ pkg, index, featured, visual }: Props) {
  const [open, setOpen] = useState(false);

  const detailsClass = `grid transition-[grid-template-rows] duration-500 ease-out-expo ${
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

  if (featured) {
    return (
      <article className="glass flex h-full flex-col rounded-2xl bg-espresso p-8 text-parchment dark:border-clay/40 dark:bg-umber md:min-h-[17rem] md:p-10">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-3xl font-medium md:text-4xl">
            {pkg.title}
          </h3>
          <span className="micro shrink-0 rounded-full border border-parchment/30 px-3 py-1 text-parchment/80">
            Популярный
          </span>
        </div>
        <p className="mt-6 max-w-[44ch] text-pretty leading-relaxed text-parchment-soft">
          {pkg.essence}
        </p>

        <div className={detailsClass}>
          <div className="overflow-hidden">
            <ul className="mt-8 space-y-3 border-t border-parchment/15 pt-8">
              {pkg.items.map((item) => (
                <li key={item} className="flex items-baseline gap-3 text-sm text-parchment/80">
                  <span className="text-clay" aria-hidden="true">·</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 opacity-80">
              <PackageVisual variant={visual} tone="dark" className="mx-auto h-36 w-full" />
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-4 pt-8">
          <div>
            <p className="micro whitespace-nowrap text-parchment/60">
              {pkg.price} · {pkg.duration}
            </p>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="micro mt-3 inline-flex items-center gap-1.5 text-parchment/70 underline decoration-parchment/30 underline-offset-4 transition-colors duration-200 hover:text-parchment"
            >
              {open ? "Скрыть" : "Подробнее"}
              {chevron}
            </button>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-parchment px-6 py-3 text-sm font-medium text-espresso transition-all duration-200 ease-out hover:bg-cream active:scale-[0.97]"
          >
            Запросить состав
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-8 transition-colors duration-300 ease-out hover:border-accent md:min-h-[17rem]">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl font-medium md:text-3xl">
          {pkg.title}
        </h3>
        <span
          className="micro shrink-0 text-muted transition-colors duration-300 group-hover:text-accent"
          aria-hidden="true"
        >
          0{index + 1}
        </span>
      </div>
      <p className="mt-4 max-w-[48ch] text-pretty text-sm leading-relaxed text-foreground-soft">
        {pkg.essence}
      </p>

      <div className={detailsClass}>
        <div className="overflow-hidden">
          <ul className="mt-6 flex flex-wrap gap-2">
            {pkg.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line px-3 py-1 text-xs text-foreground-soft"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl border border-line bg-background/50 px-4 py-3">
            <PackageVisual variant={visual} className="h-16 w-full" />
          </div>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-5">
          <p className="micro whitespace-nowrap text-muted">
            {pkg.price} · {pkg.duration}
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="micro inline-flex items-center gap-1.5 text-muted transition-colors duration-200 hover:text-accent-deep"
            >
              {open ? "Скрыть" : "Подробнее"}
              {chevron}
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors duration-200 hover:text-accent-deep"
            >
              Запросить
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
