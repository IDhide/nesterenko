import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Reveal from "@/components/ui/Reveal";
import { getArticle } from "@/lib/api";
import { site } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/blog/${slug}`,
      publishedTime: article.published_at,
      images: article.cover ? [{ url: article.cover, alt: article.title }] : [],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.cover ?? undefined,
    datePublished: article.published_at,
    inLanguage: "ru-RU",
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-6 pb-24 pt-28 md:px-10 md:pt-36">
          <Reveal>
            <nav aria-label="Хлебные крошки" className="micro text-muted">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <li>
                  <Link href="/" className="transition-colors duration-200 hover:text-accent-deep">
                    Главная
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="transition-colors duration-200 hover:text-accent-deep">
                    Блог
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground-soft">
                  {article.title}
                </li>
              </ol>
            </nav>

            <time dateTime={article.published_at} className="micro mt-8 block text-muted">
              {new Date(article.published_at).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <h1 className="mt-4 text-balance font-display text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.08]">
              {article.title}
            </h1>
          </Reveal>

          {article.cover && (
            <Reveal delay={90}>
              <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-surface">
                <Image
                  src={article.cover}
                  alt={article.title}
                  fill
                  priority
                  sizes="(min-width: 768px) 720px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          )}

          <Reveal delay={120}>
            <div className="mt-12 max-w-[62ch]">
              {(article.text ?? []).map((paragraph, i) => (
                <p
                  key={i}
                  className="text-pretty leading-relaxed text-foreground-soft [&:not(:first-child)]:mt-4"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <Link
              href="/blog"
              className="micro mt-16 inline-block text-muted transition-colors duration-200 hover:text-accent-deep"
            >
              ← Все статьи
            </Link>
          </Reveal>
        </article>
      </main>
    </>
  );
}
