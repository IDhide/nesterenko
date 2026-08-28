"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { briefTags, contacts, type Contacts } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";
import useTypewriter from "@/lib/useTypewriter";
import { validateContact } from "@/lib/validation";

/** Примеры сообщений: печатаются в плейсхолдере поля «О проекте» */
const messageExamples = [
  "Квартира 64 м², новостройка, к ноябрю",
  "Дом 120 м² для семьи с двумя детьми",
  "Кухня-гостиная 28 м² — нужна консультация",
] as const;

const okPhrase = ["Заявка отправлена — отвечу в течение дня."] as const;

/** Сообщение об успехе «печатается» при появлении (монтируется по статусу) */
function OkMessage() {
  const typed = useTypewriter(okPhrase, { loop: false, typeMs: 26 });
  return (
    <p className="mt-4 text-sm text-clay-deep" role="status">
      {typed}
      <span aria-hidden="true" className="animate-pulse">
        ▎
      </span>
    </p>
  );
}

type Props = {
  /** Контакты из админки (SiteSettings); по умолчанию — статика */
  contactsData?: Contacts;
  /** Фоновое изображение секции из админки */
  bgImage?: string;
};

export default function Contact({
  contactsData = contacts,
  bgImage = "/images/p13.png",
}: Props) {
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [contactError, setContactError] = useState<string | null>(null);
  const typedPlaceholder = useTypewriter(messageExamples);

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
    const contact = String(data.get("contact") ?? "");
    const error = validateContact(contact);
    if (error) {
      setContactError(error);
      return;
    }
    setContactError(null);
    setStatus("sending");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}/api/requests/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: String(data.get("name") ?? ""),
            contact,
            object_type: selected.join(", "),
            message: String(data.get("message") ?? ""),
          }),
        },
      );
      if (!res.ok) {
        // Бэкенд тоже валидирует контакт — показываем его сообщение
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        if (res.status === 400 && body?.error) {
          setContactError(body.error);
          setStatus("idle");
          return;
        }
        throw new Error(String(res.status));
      }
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
        src={bgImage}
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
                href={`mailto:${contactsData.email}`}
                className="mt-10 inline-block font-display text-2xl italic leading-tight underline decoration-clay decoration-1 underline-offset-8 transition-colors duration-200 ease-out hover:decoration-parchment md:text-3xl"
              >
                {contactsData.email}
              </a>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <form
              onSubmit={onSubmit}
              className="brief-sheet p-7 md:p-10"
              aria-label="Форма брифа"
            >
              {/* Шапка листа: как на чертеже — название и номер листа */}
              <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-ink/25 pb-5">
                <p className="micro text-ink-soft">Бриф на проект</p>
                <p className="micro text-clay">лист 01</p>
              </div>

              <fieldset className="mt-7">
                <legend className="micro text-ink-soft">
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
                            : "border-ink/25 text-ink hover:border-ink/60"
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
                  <label htmlFor="brief-name" className="micro text-ink-soft">
                    Имя
                  </label>
                  <input
                    id="brief-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="mt-2 w-full border-b border-ink/25 bg-transparent py-2.5 text-base text-ink outline-none transition-colors duration-200 placeholder:text-ink/45 focus:border-clay"
                    placeholder="Как к вам обращаться"
                  />
                </div>
                <div>
                  <label htmlFor="brief-contact" className="micro text-ink-soft">
                    Телефон, e-mail или Telegram
                  </label>
                  <input
                    id="brief-contact"
                    name="contact"
                    type="text"
                    autoComplete="tel"
                    required
                    aria-invalid={contactError ? true : undefined}
                    aria-describedby={contactError ? "brief-contact-error" : undefined}
                    onChange={() => setContactError(null)}
                    className={`mt-2 w-full border-b bg-transparent py-2.5 text-base text-ink outline-none transition-colors duration-200 placeholder:text-ink/45 focus:border-clay ${
                      contactError ? "border-clay-deep" : "border-ink/25"
                    }`}
                    placeholder="+7, e-mail или @username"
                  />
                  {contactError && (
                    <p id="brief-contact-error" className="mt-2 text-xs text-clay-deep" role="alert">
                      {contactError}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="brief-message" className="micro text-ink-soft">
                  О проекте
                </label>
                <textarea
                  id="brief-message"
                  name="message"
                  rows={3}
                  className="mt-2 w-full resize-none border-b border-ink/25 bg-transparent py-2.5 text-base text-ink outline-none transition-colors duration-200 placeholder:text-ink/45 focus:border-clay"
                  placeholder={typedPlaceholder}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-8 w-full rounded-full bg-espresso py-4 text-sm font-medium text-cream transition-all duration-200 ease-out hover:bg-clay-deep active:scale-[0.98] disabled:opacity-60 sm:w-auto sm:px-10"
              >
                {status === "sending" ? "Отправляем…" : "Отправить бриф"}
              </button>
              {status === "ok" && <OkMessage />}
              {status === "error" && (
                <p className="mt-4 text-sm text-clay-deep" role="alert">
                  Не удалось отправить. Напишите напрямую: {contactsData.email}
                </p>
              )}
            </form>
          </Reveal>
        </div>

        {/* Мессенджеры в зоне большого пальца */}
        <Reveal delay={180}>
          <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ["Telegram", contactsData.telegram],
                ["WhatsApp", contactsData.whatsapp],
                ["MAX", contactsData.max],
                ["Instagram", contactsData.instagram],
              ] as const
            ).map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-parchment/30 py-4 text-center text-sm font-medium text-parchment transition-all duration-200 ease-out hover:border-parchment hover:bg-parchment hover:text-espresso active:scale-[0.97]"
              >
                {label}
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-parchment/15 pt-8 text-sm text-parchment-soft">
          <p>© 2026 Татьяна Нестеренко. Дизайн интерьеров</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="transition-colors duration-200 ease-out hover:text-parchment"
            >
              Политика конфиденциальности
            </Link>
            <a
              href="#top"
              className="transition-colors duration-200 ease-out hover:text-parchment"
            >
              Наверх ↑
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
