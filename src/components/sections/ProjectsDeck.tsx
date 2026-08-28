"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Project } from "@/lib/content";

const EXIT_TRANSFORM =
  "translateX(58%) translateY(4%) rotate(10deg) scale(0.95)";

function stackTransform(pos: number): string {
  switch (pos) {
    case 0:
      return "translateX(0) translateY(0) rotate(0deg) scale(1)";
    case 1:
      return "translateX(4%) translateY(-16px) rotate(2deg) scale(0.95)";
    default:
      return "translateX(8%) translateY(-30px) rotate(-2deg) scale(0.9)";
  }
}

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export default function ProjectsDeck({ projects }: { projects: Project[] }) {
  const [deck, setDeck] = useState<number[]>(projects.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const [returning, setReturning] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const busy = leaving !== null || returning !== null;

  const next = useCallback(() => {
    if (busy) return;
    if (reduced) {
      setDeck((d) => [...d.slice(1), d[0]]);
      return;
    }
    setLeaving(deck[0]);
    window.setTimeout(() => {
      setDeck((d) => [...d.slice(1), d[0]]);
      setLeaving(null);
    }, 420);
  }, [busy, deck, reduced]);

  const prev = useCallback(() => {
    if (busy) return;
    const last = deck[deck.length - 1];
    setDeck((d) => {
      const nd = [...d];
      nd.unshift(nd.pop()!);
      return nd;
    });
    if (!reduced) {
      setReturning(last);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setReturning(null)),
      );
    }
  }, [busy, deck, reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const topIndex = deck[0];
  const top = projects[topIndex];

  return (
    <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:items-center md:justify-center md:gap-20">
      {/* Deck */}
      <div
        className="relative h-[440px] w-[320px] select-none md:h-[580px] md:w-[430px]"
        style={{ perspective: "1200px" }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) < 40) return;
          if (dx < 0) next();
          else prev();
        }}
      >
        {/* Мобильные стрелки поверх карточки: карточка + управление в одном экране */}
        <button
          type="button"
          onClick={prev}
          aria-label="Предыдущий проект"
          className="absolute -left-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/40 bg-espresso/45 text-cream backdrop-blur-sm transition-transform duration-200 active:scale-95 md:hidden"
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Следующий проект"
          className="absolute -right-2 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/40 bg-espresso/45 text-cream backdrop-blur-sm transition-transform duration-200 active:scale-95 md:hidden"
        >
          →
        </button>
        {deck.map((projectIdx, pos) => {
          const project = projects[projectIdx];
          const isLeaving = leaving === projectIdx;
          const isReturning = returning === projectIdx;
          const hidden = pos > 2 && !isLeaving;
          return (
            <button
              key={projectIdx}
              type="button"
              aria-label={`Проект: ${project.title}`}
              onClick={() => pos === 0 && !busy && next()}
              tabIndex={pos === 0 ? 0 : -1}
              className="group absolute inset-0 cursor-pointer overflow-hidden rounded-2xl bg-surface shadow-[0_24px_60px_-24px_rgba(28,25,23,0.35)] outline-none"
              style={{
                transform: isLeaving || isReturning
                  ? EXIT_TRANSFORM
                  : stackTransform(pos),
                opacity: hidden ? 0 : isLeaving ? 0 : 1,
                zIndex: projects.length - pos,
                transition: reduced
                  ? "none"
                  : "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.4s ease",
                pointerEvents: pos === 0 ? "auto" : "none",
              }}
            >
              {/* Невидимые карточки (глубже третьей) не тратят ресурсы на кадр */}
              {!hidden && (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 768px) 430px, 320px"
                  className="object-cover"
                  draggable={false}
                />
              )}
              {/* Hover reveal — название не спорит с кадром */}
              <span className="absolute inset-x-0 bottom-0 flex translate-y-2 flex-col items-start gap-1 bg-gradient-to-t from-espresso/70 to-transparent p-5 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span className="font-display text-xl text-cream">
                  {project.title}
                </span>
                <span className="micro text-cream/70">
                  {project.meta}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Caption + controls — Archival Index */}
      <div className="flex flex-col items-center gap-4 md:items-start md:gap-6">
        {/* Смена проекта — мягкий crossfade подписи, а не резкая подмена текста */}
        <div
          key={top.slug}
          className="deck-caption flex flex-col items-center gap-4 md:items-start md:gap-6"
        >
          <div className="flex items-baseline gap-3 text-muted">
            <span className="font-display text-5xl text-foreground">
              {String(topIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-sm tracking-[0.18em]">
              / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl text-foreground md:text-3xl">
              {top.title}
            </h3>
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-foreground-soft">
              {top.meta}
            </p>
            <Link
              href={`/projects/${top.slug}`}
              className="mt-3 inline-block text-sm text-accent-deep underline decoration-accent/50 underline-offset-4 transition-colors duration-200 hover:decoration-accent-deep"
            >
              Открыть кейс
            </Link>
          </div>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={prev}
            aria-label="Предыдущий проект"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-foreground-soft transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            ←
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Следующий проект"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-foreground-soft transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            →
          </button>
        </div>
        <p className="hidden max-w-[26ch] text-xs leading-relaxed text-muted md:block md:text-left">
          Листайте колоду: клик по карточке, стрелки или свайп
        </p>
      </div>
    </div>
  );
}
