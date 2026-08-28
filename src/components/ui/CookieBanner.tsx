"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "cookie-consent";

/** Уведомление о cookie: показывается один раз, выбор сохраняется в localStorage */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
      } catch {
        // storage недоступен — не показываем баннер при каждом визите
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  if (!visible) return null;

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Уведомление об использовании cookie"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-background/95 p-5 shadow-[0_24px_60px_-24px_rgba(28,25,23,0.45)] backdrop-blur-md sm:inset-x-6 sm:bottom-6"
    >
      <p className="text-pretty text-sm leading-relaxed text-foreground-soft">
        Сайт использует cookie для сохранения настроек темы и работы формы.
        Продолжая пользоваться сайтом, вы соглашаетесь с{" "}
        <Link
          href="/privacy"
          className="text-accent-deep underline decoration-accent/40 underline-offset-4 transition-colors duration-200 hover:decoration-accent-deep"
        >
          политикой конфиденциальности
        </Link>
        .
      </p>
      <button
        type="button"
        onClick={accept}
        className="mt-4 w-full rounded-full bg-foreground py-3 text-sm font-medium text-background transition-all duration-200 ease-out hover:bg-accent-deep active:scale-[0.98] sm:w-auto sm:px-8"
      >
        Принять
      </button>
    </div>
  );
}
