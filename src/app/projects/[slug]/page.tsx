import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects as staticProjects } from "@/lib/content";
import { getProject, getProjects } from "@/lib/api";
import { site } from "@/lib/seo";
import BeforeAfter from "@/components/ui/BeforeAfter";
import Header from "@/components/layout/Header";
import Reveal from "@/components/ui/Reveal";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return staticProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  const title = `${project.title} — ${project.meta}, ${project.area}`;
  const description = `${project.meta}. Стиль: ${project.style.toLowerCase()}, площадь ${project.area}, ${project.year} год. Дизайн интерьера — Татьяна Нестеренко.`;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/projects/${slug}`,
      images: [{ url: project.image, alt: `${project.title}: ${project.meta}` }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const all = await getProjects();
  const project = await getProject(slug);
  if (!project) notFound();

  const index = all.findIndex((p) => p.slug === slug);
  const next = all[(index + 1) % all.length];

  const imageUrl = project.image.startsWith("http")
    ? project.image
    : `${site.url}${project.image}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Проекты",
            item: `${site.url}/#portfolio`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${site.url}/projects/${slug}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description[0] ?? project.meta,
        image: imageUrl,
        dateCreated: project.year,
        author: { "@type": "Person", name: site.name, url: site.url },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:px-10 md:pt-36">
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
                  <Link href="/#portfolio" className="transition-colors duration-200 hover:text-accent-deep">
                    Проекты
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground-soft">
                  {project.title}
                </li>
              </ol>
            </nav>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
              <h1 className="max-w-[16ch] text-balance font-display text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.05]">
                {project.title}
              </h1>
              <dl className="flex gap-8 pb-2 text-sm">
                <div>
                  <dt className="micro text-muted">Стиль</dt>
                  <dd className="mt-1">{project.style}</dd>
                </div>
                <div>
                  <dt className="micro text-muted">Площадь</dt>
                  <dd className="mt-1">{project.area}</dd>
                </div>
                <div>
                  <dt className="micro text-muted">Год</dt>
                  <dd className="mt-1">{project.year}</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl bg-surface">
              <Image
                src={project.image}
                alt={`${project.title}: ${project.meta}`}
                fill
                priority
                sizes="(min-width: 1152px) 1100px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <p className="micro text-accent-deep lg:col-span-3">О проекте</p>
              <div className="max-w-[62ch] lg:col-span-8">
                {project.description.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-pretty leading-relaxed text-foreground-soft [&:not(:first-child)]:mt-4"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          {project.beforeAfter && (
            <Reveal>
              <div className="mt-20">
                <div className="mb-8 flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-3xl font-medium md:text-4xl">
                    До и после
                  </h2>
                  <span className="micro text-muted">Тяните ползунок</span>
                </div>
                <BeforeAfter
                  before={project.beforeAfter.before}
                  after={project.beforeAfter.after}
                  alt={project.title}
                />
              </div>
            </Reveal>
          )}

          <div className="mt-20">
            <h2 className="font-display text-3xl font-medium md:text-4xl">
              Галерея
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5">
              {project.gallery.map((src, i) => (
                <Reveal key={src} delay={(i % 2) * 80} className={i % 3 === 0 ? "sm:col-span-2" : ""}>
                  <div
                    className={`relative overflow-hidden rounded-2xl bg-surface ${
                      i % 3 === 0 ? "aspect-[16/8]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${project.title}, фото ${i + 1}`}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out-expo hover:scale-[1.03]"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal>
            <Link
              href={`/projects/${next.slug}`}
              className="group mt-24 flex items-center justify-between gap-6 border-t border-line pt-10 max-md:mt-16 max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-surface max-md:p-6 max-md:shadow-sm max-md:active:scale-[0.98] max-md:transition-transform"
            >
              <div>
                <p className="micro text-muted">Следующий проект</p>
                <p className="mt-3 font-display text-3xl font-medium transition-colors duration-200 group-hover:text-accent-deep md:text-5xl">
                  {next.title}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="font-display text-3xl text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent-deep max-md:flex max-md:h-12 max-md:w-12 max-md:shrink-0 max-md:items-center max-md:justify-center max-md:rounded-full max-md:bg-foreground max-md:text-xl max-md:text-background md:text-5xl"
              >
                →
              </span>
            </Link>
          </Reveal>
        </article>
      </main>
    </>
  );
}
