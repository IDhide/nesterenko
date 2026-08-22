"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";

type BeforeAfterProps = {
  before: string;
  after: string;
  alt: string;
};

/**
 * Before/After comparison slider.
 * Pointer drag + keyboard (arrows) on a native slider role.
 * Clip-path only — no layout animation.
 */
export default function BeforeAfter({ before, after, alt }: BeforeAfterProps) {
  const root = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);

  const setFromClientX = useCallback((clientX: number) => {
    const el = root.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, next)));
  }, []);

  return (
    <div
      ref={root}
      className="relative aspect-[16/10] touch-none select-none overflow-hidden rounded-2xl bg-surface"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) setFromClientX(e.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      {/* После — полный кадр */}
      <Image
        src={after}
        alt={`${alt}: после`}
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover"
        draggable={false}
      />
      {/* До — обрезается справа */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={before}
          alt={`${alt}: до`}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
          draggable={false}
        />
      </div>

      {/* Ручка */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Сравнение: до и после"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-orientation="horizontal"
        className="absolute inset-y-0 z-10 w-11 cursor-ew-resize outline-none"
        style={{ left: `calc(${pos}% - 22px)` }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 4));
          if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 4));
          if (e.key === "Home") setPos(4);
          if (e.key === "End") setPos(96);
        }}
      >
        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-cream/90" />
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-xs font-medium text-ink shadow-lg">
          ⇔
        </span>
      </div>

      <span className="micro absolute left-4 top-4 rounded-full bg-espresso/55 px-3 py-1 text-cream">
        До
      </span>
      <span className="micro absolute right-4 top-4 rounded-full bg-espresso/55 px-3 py-1 text-cream">
        После
      </span>
    </div>
  );
}
