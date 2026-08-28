import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Reveal from "@/components/ui/Reveal";
import { getArticles } from "@/lib/api";

export const metadata: Metadata = {
  title: "Блог",
  description:
    "Статьи о дизайне интерьеров: планировки, материалы, свет и практика реальных проектов Татьяны Нестеренко.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPage() {
  const articles = await getArticles();

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:px-10 md:pt-36">
          <p className="micro text-accent-deep">Блог</p>
          <h1 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.08]">
            Заметки о дизайне
          </h1>

          {articles.length === 0 ? (
            <p className="mt-14 max-w-[46ch] text-pretty leading-relaxed text-foreground-soft">
              Статьи скоро появятся: разбираю планировки, материалы и решения
              из реальных проектов. Загляните позже.
            </p>
          ) : (
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-20 md:gap-5 lg:grid-cols-3">
              {articles.map((article, i) => (
                <Reveal key={article.slug} delay={i * 70} className="h-full">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:border-accent hover:shadow-[0_20px_45px_-20px_rgba(28,25,23,0.3)]"
                  >
                    {article.cover && (
                      <div className="relative aspect-[16/10] overflow-hidden bg-linen">
                        <Image
                          src={article.cover}
                          alt={article.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <time
                        dateTime={article.published_at}
                        className="micro text-muted"
                      >
                        {formatDate(article.published_at)}
                      </time>
                      <h2 className="mt-3 font-display text-2xl font-medium leading-snug transition-colors duration-200 group-hover:text-accent-deep">
                        {article.title}
                      </h2>
                      <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-foreground-soft">
                        {article.excerpt}
                      </p>
                      <span className="micro mt-5 inline-flex items-center gap-1.5 text-accent-deep">
                        Читать
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
