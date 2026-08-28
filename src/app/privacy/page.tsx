import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description:
    "Политика обработки персональных данных: какие данные собирает сайт, зачем и как они защищаются.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "1. Общие положения",
    text: [
      "Настоящая политика описывает порядок обработки персональных данных на сайте в соответствии с Федеральным законом РФ № 152-ФЗ «О персональных данных».",
      "Оператор персональных данных — Татьяна Нестеренко, дизайнер интерьеров (далее — Оператор). Используя сайт и отправляя форму заявки, вы выражаете согласие с этой политикой.",
    ],
  },
  {
    title: "2. Какие данные собираются",
    text: [
      "При отправке формы заявки вы передаёте: имя, контакт для связи (телефон или ник в мессенджере), тип объекта и произвольное описание проекта.",
      "Сайт также использует технические cookie: настройка темы оформления и факт согласия с использованием cookie. Эти данные хранятся только в вашем браузере и не передаются на сервер.",
    ],
  },
  {
    title: "3. Цели обработки",
    text: [
      "Персональные данные используются исключительно для связи с вами по поводу заявки: обсуждения проекта, подготовки предложения и заключения договора.",
      "Данные не используются для рекламных рассылок и не передаются третьим лицам, за исключением случаев, предусмотренных законодательством РФ.",
    ],
  },
  {
    title: "4. Хранение и защита",
    text: [
      "Заявки хранятся в защищённой базе данных с ограниченным доступом. Срок хранения — не более необходимого для целей обработки.",
      "Оператор принимает необходимые организационные и технические меры для защиты данных от неправомерного доступа, изменения, раскрытия или уничтожения.",
    ],
  },
  {
    title: "5. Ваши права",
    text: [
      "Вы вправе запросить уточнение, блокирование или уничтожение своих персональных данных, а также отозвать согласие на их обработку.",
      "Для этого напишите на hello@nesterenko.design или в Telegram — ссылка в разделе «Контакт».",
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-6 pb-24 pt-28 md:px-10 md:pt-36">
          <Link
            href="/"
            className="micro inline-block text-muted transition-colors duration-200 hover:text-accent-deep"
          >
            ← На главную
          </Link>
          <h1 className="mt-8 text-balance font-display text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.08]">
            Политика конфиденциальности
          </h1>
          <p className="mt-4 text-sm text-muted">
            Редакция от 29 августа 2026 г.
          </p>

          {sections.map((section) => (
            <section key={section.title} className="mt-12">
              <h2 className="font-display text-2xl font-medium md:text-3xl">
                {section.title}
              </h2>
              {section.text.map((paragraph, i) => (
                <p
                  key={i}
                  className="mt-4 text-pretty leading-relaxed text-foreground-soft"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
    </>
  );
}
