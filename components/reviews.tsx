import { VideoPlayer } from "@/components/video-player"
import { VIDEO_REVIEWS, WRITTEN_REVIEWS, type Review } from "@/lib/testimonials"

function Byline({ review }: { review: Review }) {
  return (
    <figcaption className="mt-4 text-sm leading-snug text-ink-soft">
      <span className="block font-semibold text-ink">{review.name}</span>
      {[review.role, review.company].filter(Boolean).join(", ")}
    </figcaption>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="bg-white px-5 py-20 text-ink sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold leading-[1.02] sm:text-5xl">What clients say after it goes live</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Owners and operators, in their own words. The quotes under each video are taken word for word from the
            recording.
          </p>
        </div>

        {VIDEO_REVIEWS.length > 0 ? (
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {VIDEO_REVIEWS.map((r) => (
              <figure key={r.slug}>
                {r.video ? (
                  <VideoPlayer
                    src={r.video.src}
                    poster={r.video.poster}
                    title={`${r.name}, ${r.company}`}
                    length={r.video.length}
                    trackAs={`review_${r.slug}`}
                    className="ring-1 ring-ink/10"
                  />
                ) : null}
                <blockquote className="mt-6 font-[family-name:var(--font-display)] text-[1.375rem] font-medium leading-snug tracking-tight">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <Byline review={r} />
              </figure>
            ))}
          </div>
        ) : null}

        <div className="mt-16 grid gap-10 border-t border-line pt-12 md:grid-cols-2 md:gap-16">
          {WRITTEN_REVIEWS.map((r) => (
            <figure key={r.slug}>
              <blockquote className="text-lg leading-relaxed">&ldquo;{r.quote}&rdquo;</blockquote>
              <Byline review={r} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
