"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setDark(document.documentElement.classList.contains("dark"));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // storage unavailable — theme just won't persist
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Переключить на светлую тему" : "Переключить на тёмную тему"}
      className="group flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-foreground-soft transition-colors duration-300 hover:border-accent hover:text-foreground"
    >
      <span
        className={`inline-block h-2 w-2 rounded-full transition-colors duration-300 ${
          dark ? "bg-accent" : "bg-muted group-hover:bg-accent"
        }`}
      />
      <span className="hidden min-[480px]:inline">
        {dark === null ? "Тема" : dark ? "Светлая" : "Тёмная"}
      </span>
    </button>
  );
}
