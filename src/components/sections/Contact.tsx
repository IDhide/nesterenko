"use client";

import { useState } from "react";
import Image from "next/image";
import { briefTags, contacts } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Contact() {
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const toggleTag = (tag: string) =>
    setSelected((current) =>
      current.includes(tag)
        ? current.filter((t) => t !== tag)
        : [...current, tag],
    );

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}/api/requests/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: String(data.get("name") ?? ""),
            contact: String(data.get("contact") ?? ""),
            object_type: selected.join(", "),
            message: String(data.get("message") ?? ""),
          }),
        },
      );
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setSelected([]);
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-espresso text-parchment"
    >
      {/* Фактурный фон: тот же интерьер, ушедший в темноту */}
      <Image
        src="/images/p13.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-15"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-espresso/60" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="micro text-clay">Контакт</p>
              <h2 className="mt-4 max-w-[14ch] text-balance font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.08]">
                Обсудим ваш проект?
              </h2>
              <p className="mt-6 max-w-[46ch] text-pretty leading-relaxed text-parchment-soft">
                Расскажите о квартире или доме: площадь, город, сроки. Отвечу
                в течение дня и предложу подходящий формат работы.
              </p>
              <a
                href={`mailto:${contacts.email}`}
                className="mt-10 inline-block font-display text-2xl italic leading-tight underline decoration-clay decoration-1 underline-offset-8 transition-colors duration-200 ease-out hover:decoration-parchment md:text-3xl"
              >
                {contacts.email}
              </a>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <form
              onSubmit={onSubmit}
              className="glass rounded-2xl p-7 md:p-10"
              aria-label="Форма брифа"
            >
              <fieldset>
                <legend className="micro text-parchment-soft">
                  Тип объекта
                </legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {briefTags.map((tag) => {
                    const active = selected.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleTag(tag)}
                        className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ease-out active:scale-[0.97] ${
                          active
                            ? "border-clay bg-clay text-espresso"
                            : "border-parchment/30 text-parchment hover:border-parchment/70"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="brief-name" className="micro text-parchment-soft">
                    Имя
                  </label>
                  <input
                    id="brief-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="mt-2 w-full border-b border-parchment/30 bg-transparent py-2.5 text-base text-parchment outline-none transition-colors duration-200 placeholder:text-parchment/55 focus:border-clay"
                    placeholder="Как к вам обращаться"
                  />
                </div>
                <div>
                  <label htmlFor="brief-contact" className="micro text-parchment-soft">
                    Телефон или Telegram
                  </label>
                  <input
                    id="brief-contact"
                    name="contact"
                    type="text"
                    autoComplete="tel"
                    required
                    className="mt-2 w-full border-b border-parchment/30 bg-transparent py-2.5 text-base text-parchment outline-none transition-colors duration-200 placeholder:text-parchment/55 focus:border-clay"
                    placeholder="+7 или @username"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="brief-message" className="micro text-parchment-soft">
                  О проекте
                </label>
                <textarea
                  id="brief-message"
                  name="message"
                  rows={3}
                  className="mt-2 w-full resize-none border-b border-parchment/30 bg-transparent py-2.5 text-base text-parchment outline-none transition-colors duration-200 placeholder:text-parchment/55 focus:border-clay"
                  placeholder="Площадь, город, сроки"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-8 w-full rounded-full bg-parchment py-4 text-sm font-medium text-espresso transition-all duration-200 ease-out hover:bg-cream active:scale-[0.98] disabled:opacity-60 sm:w-auto sm:px-10"
              >
                {status === "sending" ? "Отправляем…" : "Отправить бриф"}
              </button>
              {status === "ok" && (
                <p className="mt-4 text-sm text-clay" role="status">
                  Заявка отправлена — отвечу в течение дня.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 text-sm text-clay" role="alert">
                  Не удалось отправить. Напишите напрямую: {contacts.email}
                </p>
              )}
            </form>
          </Reveal>
        </div>

        {/* Мессенджеры в зоне большого пальца */}
        <Reveal delay={180}>
          <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={contacts.telegram}
              className="rounded-full border border-parchment/30 py-4 text-center text-sm font-medium text-parchment transition-all duration-200 ease-out hover:border-parchment hover:bg-parchment hover:text-espresso active:scale-[0.97]"
            >
              Telegram
            </a>
            <a
              href={contacts.whatsapp}
              className="rounded-full border border-parchment/30 py-4 text-center text-sm font-medium text-parchment transition-all duration-200 ease-out hover:border-parchment hover:bg-parchment hover:text-espresso active:scale-[0.97]"
            >
              WhatsApp
            </a>
            <a
              href={contacts.instagram}
              className="rounded-full border border-parchment/30 py-4 text-center text-sm font-medium text-parchment transition-all duration-200 ease-out hover:border-parchment hover:bg-parchment hover:text-espresso active:scale-[0.97]"
            >
              Instagram
            </a>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-parchment/15 pt-8 text-sm text-parchment-soft">
          <p>© 2026 Татьяна Нестеренко. Дизайн интерьеров</p>
          <a
            href="#top"
            className="transition-colors duration-200 ease-out hover:text-parchment"
          >
            Наверх ↑
          </a>
        </div>
      </div>
    </section>
  );
}
