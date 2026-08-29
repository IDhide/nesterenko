"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Review } from "@/lib/content";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

const arrowClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-line text-foreground-soft transition-all duration-300 hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-35";

const GAP = 20;

/**
 * Лента отзывов в стиле переписки: «входящие» пузыри с хвостиком,
 * аватар с инициалами, проект как reply-цитата, ✓✓ «прочитано».
 * Единая логика листания: стрелки, свайп, drag и точки приводят
 * к одним и тем же snap-позициям карточек.
 */
export default function ReviewsDeck({ reviews }: { reviews: Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [index, setIndex] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  /** Шаг ленты = ширина карточки + зазор (карточки одинаковой ширины) */
  const step = useCallback(() => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("article");
    return card ? card.offsetWidth + GAP : 420;
  }, []);

  const count = reviews.length;

  // Текущий индекс — из фактической позиции скролла: свайп, стрелки
  // и точки всегда синхронизированы
  useEffect(() => {
    const el = track.current;
    if (!el) return;

    const update = () => {
      // Контролы имеют смысл, только если следующая карточка реально
      // достижима скроллом (overflow больше половины шага)
      setCanScroll(el.scrollWidth > el.clientWidth + step() / 2);
      const idx = Math.round(el.scrollLeft / step());
      setIndex(Math.min(count - 1, Math.max(0, idx)));
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [count, step]);

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const target = Math.min(count - 1, Math.max(0, i));
      el.scrollTo({ left: target * step(), behavior: "smooth" });
    },
    [count, step],
  );

  return (
    <div className="mt-14 md:mt-20">
      {canScroll && (
        <div className="mb-6 flex items-center justify-between gap-4">
          {/* Точки: позиция в ленте + быстрый переход */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Отзывы">
            {reviews.map((review, i) => (
              <button
                key={`${review.name}-${i}`}
                type="button"
                role="tab"
                aria-selected={index === i}
                aria-label={`Отзыв ${i + 1} из ${count}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === i
                    ? "w-6 bg-accent"
                    : "w-1.5 bg-line hover:bg-accent/50"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Предыдущий отзыв"
              className={arrowClass}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index >= count - 1}
              aria-label="Следующий отзыв"
              className={arrowClass}
            >
              →
            </button>
          </div>
        </div>
      )}

      <div
        ref={track}
        className="no-scrollbar -mx-6 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 select-none active:cursor-grabbing md:-mx-10 md:px-10"
        onPointerDown={(e) => {
          if (!track.current) return;
          drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const el = track.current;
          if (!drag.current || !el) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 6 && !drag.current.moved) {
            drag.current.moved = true;
            // На время drag отключаем snap, иначе лента дёргается
            el.style.scrollSnapType = "none";
          }
          if (drag.current.moved) el.scrollLeft = drag.current.left - dx;
        }}
        onPointerUp={() => {
          if (track.current) track.current.style.scrollSnapType = "";
          if (drag.current?.moved) suppressClick.current = true;
          drag.current = null;
        }}
        onPointerCancel={() => {
          if (track.current) track.current.style.scrollSnapType = "";
          drag.current = null;
        }}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {reviews.map((review, i) => (
          <article
            key={`${review.name}-${i}`}
            className="w-[78%] shrink-0 snap-start sm:w-[400px]"
          >
            {/* Пузырь сообщения: хвостик внизу слева, к аватару */}
            <div className="relative rounded-2xl rounded-bl-md bg-background p-5 shadow-[0_14px_30px_-18px_rgba(28,25,23,0.25)] before:absolute before:-bottom-1.5 before:left-5 before:h-4 before:w-4 before:rotate-45 before:rounded-[3px] before:bg-background before:content-[''] md:p-7">
              {review.project_title && (
                <div className="border-l-2 border-clay pl-3">
                  <p className="micro text-muted">проект</p>
                  {review.project_slug ? (
                    <Link
                      href={`/projects/${review.project_slug}`}
                      className="micro mt-1 inline-block text-accent-deep underline decoration-accent/40 underline-offset-4 transition-colors duration-200 hover:decoration-accent-deep"
                    >
                      {review.project_title}
                    </Link>
                  ) : (
                    <p className="micro mt-1 text-foreground-soft">
                      {review.project_title}
                    </p>
                  )}
                </div>
              )}
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-foreground">
                {review.text}
              </p>
              <div className="mt-4 flex justify-end">
                <span aria-hidden="true" className="text-xs text-clay">
                  ✓✓
                </span>
              </div>
            </div>

            {/* Автор: аватар с инициалами или фото */}
            <div className="mt-4 flex items-center gap-3 pl-1.5">
              {review.photo ? (
                <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={review.photo}
                    alt={review.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay font-display text-sm text-cream">
                  {initials(review.name)}
                </span>
              )}
              <div>
                <p className="text-sm font-medium">{review.name}</p>
                <p className="micro mt-0.5 text-muted">клиент студии</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
