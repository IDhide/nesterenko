"use client";

import { useEffect, useState } from "react";

type Options = {
  /** Скорость набора, мс/символ */
  typeMs?: number;
  /** Скорость стирания, мс/символ (только при loop) */
  deleteMs?: number;
  /** Пауза после полного набора */
  pauseMs?: number;
  /** true — цикл «набор → стирание → следующая фраза», false — напечатать один раз */
  loop?: boolean;
};

/**
 * «Печатающийся» текст: быстрый набор посимвольно.
 * При prefers-reduced-motion — сразу первая фраза целиком.
 */
export default function useTypewriter(
  phrases: readonly string[],
  { typeMs = 42, deleteMs = 16, pauseMs = 2400, loop = true }: Options = {},
): string {
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setText(phrases[0]));
      return () => cancelAnimationFrame(id);
    }

    let phrase = 0;
    let char = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const current = phrases[phrase];
      if (!deleting) {
        char += 1;
        setText(current.slice(0, char));
        if (char === current.length) {
          if (!loop) return; // одноразовый набор — стоп
          deleting = true;
          timer = window.setTimeout(tick, pauseMs);
          return;
        }
        timer = window.setTimeout(tick, typeMs);
      } else {
        char -= 1;
        setText(current.slice(0, char));
        if (char === 0) {
          deleting = false;
          phrase = (phrase + 1) % phrases.length;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, deleteMs);
      }
    };

    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
  }, [phrases, typeMs, deleteMs, pauseMs, loop]);

  return text;
}
