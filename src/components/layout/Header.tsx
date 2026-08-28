"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/layout/ThemeToggle";

const links = [
  { href: "#philosophy", label: "Философия" },
  { href: "#packages", label: "Услуги" },
  { href: "#portfolio", label: "Проекты" },
  { href: "#stages", label: "Этапы" },
  { href: "/blog", label: "Блог" },
  { href: "#contact", label: "Контакт" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Прозрачная шапка поверх видео — только на главной; на страницах кейсов шапка всегда плотная
  const solid = scrolled || open || pathname !== "/";
  // Якоря живут на главной: со страниц кейсов ведём на главную с якорем.
  // Маршруты (/blog) возвращаем как есть.
  const anchor = (href: string) => {
    if (!href.startsWith("#")) return href;
    return pathname === "/" ? href : `/${href}`;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ease-out-expo ${
        solid
          ? "border-b border-line bg-background/85 text-foreground backdrop-blur-md"
          : "border-b border-transparent text-cream"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20 md:px-10">
        <a
          href={anchor("#top")}
          className="font-display text-xl tracking-wide md:text-2xl"
          onClick={() => setOpen(false)}
        >
          Нестеренко
        </a>

        <nav
          className="hidden items-center gap-8 text-sm lg:flex"
          aria-label="Основная навигация"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={anchor(link.href)}
              className={`transition-colors duration-200 ease-out ${
                solid ? "hover:text-accent-deep" : "hover:text-cream/70"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={anchor("#contact")}
            className={`hidden rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ease-out active:scale-[0.97] md:inline-block ${
              solid
                ? "bg-foreground text-background hover:bg-accent-deep"
                : "border border-cream/50 text-cream hover:bg-cream/10"
            }`}
          >
            Обсудить проект
          </a>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6">
              <span
                className={`absolute left-0 top-0 block h-px w-full bg-current transition-transform duration-200 ease-out ${
                  open ? "translate-y-[5.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-px w-full bg-current transition-transform duration-200 ease-out ${
                  open ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-background px-6 pb-6 pt-2 text-foreground lg:hidden"
          aria-label="Мобильная навигация"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={anchor(link.href)}
              className="block border-b border-line py-4 text-base last:border-b-0"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={anchor("#contact")}
            className="mt-4 block rounded-full bg-foreground py-3 text-center text-sm font-medium text-background active:scale-[0.97]"
            onClick={() => setOpen(false)}
          >
            Обсудить проект
          </a>
        </nav>
      )}
    </header>
  );
}
