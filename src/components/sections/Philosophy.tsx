"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const principles = ["Эстетика", "Функциональность", "Практичность"];

type Props = {
  /** Тексты и портрет из админки (SiteSettings); по умолчанию — статика */
  p1?: string;
  p2?: string;
  about?: string;
  portrait?: string;
};

export default function Philosophy({
  p1 = "Интерьер начинается с образа жизни, а не с картинки. Я проектирую квартиры, дома и апартаменты, в которых удобно не только на фотографии, но и в обычный вторник утром.",
  p2 = "В работе опираюсь на привычки и сценарии семьи: как вы завтракаете, где храните велосипед, любите ли читать в кресле. Из этого складывается планировка, а уже потом материалы, свет и мебель.",
  about = "Меня зовут Татьяна Нестеренко. 8 лет проектирую жилые интерьеры: от небольших квартир до загородных домов. Каждый проект веду лично — от первого замера до расстановки декора на последней полке.",
  portrait = "/images/noroot.jpg",
}: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Фон секции плавно уходит в sand по мере скролла
      gsap.fromTo(
        "[data-bg-shift]",
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );

      // Параллакс портрета
      gsap.fromTo(
        "[data-parallax]",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-parallax-wrap]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      // Слова-принципы появляются по скроллу
      gsap.utils.toArray<HTMLElement>("[data-principle]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 56, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="philosophy"
      className="relative scroll-mt-24 overflow-hidden py-16 md:py-24"
    >
      <div data-bg-shift className="absolute inset-0 bg-surface" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-start gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none" data-parallax-wrap>
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[4px] rounded-t-[999px] bg-linen">
            <div data-parallax className="absolute inset-[-10%]">
              <Image
                src={portrait}
                alt="Татьяна Нестеренко, дизайнер интерьеров"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <p className="micro mt-5 text-muted">
            Татьяна Нестеренко · основатель студии
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="micro text-accent-deep">Философия</p>

          <ul className="mt-8">
            {principles.map((word, i) => (
              <li
                key={word}
                data-principle
                className="flex items-baseline gap-5 border-b border-line py-5 first:border-t md:py-6"
              >
                <span className="micro shrink-0 text-muted" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="font-display text-[clamp(1.9rem,4.5vw,3.75rem)] font-medium leading-none">
                  {word}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 max-w-[56ch]">
            <p className="text-pretty leading-relaxed text-foreground-soft">
              {p1}
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-foreground-soft">
              {p2}
            </p>
          </div>

          <div className="mt-10 max-w-[56ch] border-t border-line pt-8">
            <p className="micro text-accent-deep">Обо мне</p>
            <p className="mt-4 text-pretty leading-relaxed text-foreground-soft">
              {about}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
