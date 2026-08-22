import { packages } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Packages() {
  const featured = packages.find((p) => p.featured)!;
  const rest = packages.filter((p) => !p.featured);

  return (
    <section id="packages" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="micro text-accent-deep">Услуги</p>
          <h2 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12]">
            Пакеты услуг
          </h2>
          <p className="mt-4 max-w-[52ch] text-pretty leading-relaxed text-foreground-soft">
            Четыре формата под разные задачи: от планировки до проекта
            с полным сопровождением стройки.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-2 md:gap-5">
          {/* Центральный, glass: тёмный модуль по замыслу */}
          <Reveal className="md:row-span-3">
            <article className="glass flex h-full min-h-[320px] flex-col justify-between rounded-2xl bg-espresso p-8 text-parchment dark:border-clay/40 dark:bg-umber md:min-h-0 md:p-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-3xl font-medium md:text-4xl">
                    {featured.title}
                  </h3>
                  <span className="micro shrink-0 rounded-full border border-parchment/30 px-3 py-1 text-parchment/80">
                    Популярный
                  </span>
                </div>
                <p className="mt-6 max-w-[44ch] text-pretty leading-relaxed text-parchment-soft">
                  {featured.essence}
                </p>
                <ul className="mt-8 space-y-3 border-t border-parchment/15 pt-8">
                  {[
                    "Планировочные решения",
                    "3D-визуализации",
                    "Рабочие чертежи",
                    "Спецификации и ведомости",
                  ].map((item) => (
                    <li key={item} className="flex items-baseline gap-3 text-sm text-parchment/80">
                      <span className="text-clay" aria-hidden="true">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-parchment px-6 py-3 text-sm font-medium text-espresso transition-all duration-200 ease-out hover:bg-cream active:scale-[0.97]"
              >
                Запросить состав
                <span aria-hidden="true">→</span>
              </a>
            </article>
          </Reveal>

          {rest.map((pkg, i) => (
            <Reveal key={pkg.title} delay={(i + 1) * 70}>
              <article className="group flex min-h-[200px] flex-col justify-between rounded-2xl border border-line bg-surface p-8 transition-colors duration-300 ease-out hover:border-accent md:min-h-[220px]">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium md:text-3xl">
                    {pkg.title}
                  </h3>
                  <span
                    className="micro shrink-0 text-muted transition-colors duration-300 group-hover:text-accent"
                    aria-hidden="true"
                  >
                    0{packages.indexOf(pkg) + 1}
                  </span>
                </div>
                <p className="mt-6 max-w-[48ch] text-pretty text-sm leading-relaxed text-foreground-soft transition-all duration-300 ease-out [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100">
                  {pkg.essence}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
