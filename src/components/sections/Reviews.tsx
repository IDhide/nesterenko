import Reveal from "@/components/ui/Reveal";
import ReviewsDeck from "@/components/sections/ReviewsDeck";
import { getReviews } from "@/lib/api";

/** Отзывы клиентов: из админки (fallback — статика). Пустой список — секция скрыта. */
export default async function Reviews() {
  const reviews = await getReviews();
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="scroll-mt-24 overflow-hidden bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="micro text-accent-deep">Отзывы</p>
          <h2 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.12]">
            Слова клиентов
          </h2>
        </Reveal>

        <ReviewsDeck reviews={reviews} />
      </div>
    </section>
  );
}
