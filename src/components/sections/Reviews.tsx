import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { getReviews } from "@/lib/api";

/** Отзывы клиентов: из админки (fallback — статика). Пустой список — секция скрыта. */
export default async function Reviews() {
  const reviews = await getReviews();
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="scroll-mt-24 bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="micro text-accent-deep">Отзывы</p>
          <h2 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12]">
            Слова клиентов
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
          {reviews.map((review, i) => (
            <Reveal key={`${review.name}-${i}`} delay={i * 70} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-background p-8">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-none text-accent"
                >
                  «
                </span>
                <blockquote className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-foreground-soft">
                  {review.text}
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-5">
                  <p className="font-medium">{review.name}</p>
                  {review.project_title &&
                    (review.project_slug ? (
                      <Link
                        href={`/projects/${review.project_slug}`}
                        className="micro mt-2 inline-block text-accent-deep underline decoration-accent/40 underline-offset-4 transition-colors duration-200 hover:decoration-accent-deep"
                      >
                        {review.project_title}
                      </Link>
                    ) : (
                      <p className="micro mt-2 text-muted">{review.project_title}</p>
                    ))}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
