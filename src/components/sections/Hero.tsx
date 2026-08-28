"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const headlineLines: { words: string[]; italic?: boolean }[] = [
  { words: ["Дизайн", "интерьера,"] },
  { words: ["в", "котором", "хочется", "жить"], italic: true },
];

const metrics = [
  { value: "8 лет", label: "практики" },
  { value: "60+", label: "проектов" },
  { value: "4000+ м²", label: "реализовано" },
];

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Hero({
  subtitle = "Жилые пространства под ключ: от перепланировки и чертежей до декора на последней полке.",
  poster = "/images/hero-poster.jpg",
}: {
  /** Подзаголовок и постер из админки (SiteSettings); по умолчанию — статика */
  subtitle?: string;
  poster?: string;
}) {
  const reduced = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);

  // Не жжём GPU на декодирование видео, когда hero уехал за экран
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-espresso">
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={poster}
        src="/images/hero-video.mp4"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-espresso/15" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-10 pt-40 md:px-10">
        <h1 className="max-w-[70vw] font-display text-[clamp(2.75rem,7vw,6rem)] font-medium leading-[1.04] text-cream">
          {headlineLines.map((line, lineIndex) => (
            <span key={lineIndex} className="block">
              {line.words.map((word, wordIndex) => {
                const i = lineIndex * 3 + wordIndex;
                return (
                  <span
                    key={wordIndex}
                    className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top"
                  >
                    <motion.span
                      className={`inline-block ${line.italic ? "italic" : ""}`}
                      initial={reduced ? false : { y: "115%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.25 + i * 0.07,
                        ease: EASE,
                      }}
                    >
                      {word}
                      {wordIndex < line.words.length - 1 ? " " : ""}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-6 max-w-[46ch] text-pretty text-base leading-relaxed text-cream/80 md:text-lg"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
        >
          {subtitle}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-4"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
        >
          <MagneticButton
            href="#portfolio"
            className="rounded-full bg-cream px-7 py-3.5 text-sm font-medium text-ink hover:bg-linen"
          >
            Смотреть работы
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="rounded-full border border-cream/50 px-7 py-3.5 text-sm font-medium text-cream hover:bg-cream/10"
          >
            Обсудить проект
          </MagneticButton>
        </motion.div>

        {/* Archival index metrics along the bottom edge */}
        <motion.dl
          className="mt-16 grid grid-cols-3 gap-4 border-t border-cream/20 pt-6 md:mt-24"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          {metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="micro text-cream/60">{metric.label}</dt>
              <dd className="mt-1 font-display text-2xl text-cream md:text-4xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
