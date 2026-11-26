import Link from "next/link"
import { VideoPlayer } from "@/components/video-player"
import { TalkButton } from "@/components/talk-button"
import { USE_CASES } from "@/lib/use-cases"
import { VIDEO_REVIEWS, WRITTEN_REVIEWS } from "@/lib/testimonials"

const proof = [
  { figure: "1,000,000+", label: "minutes of calls answered every month" },
  { figure: "1,832", label: "service calls handled for one dealership in eight months" },
  { figure: "24/7", label: "nights, weekends and the lunch rush, on every line" },
]

export function Hero() {
  const call = USE_CASES.find((u) => u.slug === "receptionist")
  const review = VIDEO_REVIEWS[0] ?? WRITTEN_REVIEWS[0]

  return (
    <section className="bg-mist pt-16 text-ink">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pb-16 pt-14 sm:px-8 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 lg:pb-20">
        <div>
          <h1 className="text-[2.75rem] font-bold leading-[0.98] sm:text-6xl lg:text-[4.25rem]">
            The phone rings. Your agent answers, and books the job.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
            OpenFlow builds AI agents that answer your calls, call and text your leads back, and put appointments on
            your calendar, day and night.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/partner-intake"
              className="inline-flex h-12 items-center justify-center rounded-md bg-brand px-6 text-base font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Book a demo
            </Link>
            <TalkButton className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-ink/20 bg-white px-6 text-base font-semibold text-ink transition-colors hover:border-ink/40">
              Talk to our agent now
            </TalkButton>
          </div>

          {review ? (
            <figure className="mt-10 max-w-[34rem] border-l-2 border-brand pl-5">
              <blockquote className="text-[1.0625rem] leading-relaxed text-ink">&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm text-ink-soft">
                <span className="font-semibold text-ink">{review.name}</span>
                {review.role ? `, ${review.role}` : ""}, {review.company}
              </figcaption>
            </figure>
          ) : null}
        </div>

        {call?.video ? (
          <div>
            <VideoPlayer
              src={call.video.src}
              poster={call.video.poster}
              title="A real call at a car dealership"
              length={call.video.length}
              trackAs="home_hero_receptionist"
              eager
              className="shadow-[0_30px_60px_-30px_rgba(6,28,36,0.45)] ring-1 ring-ink/10"
            />
            <p className="mt-3 flex items-start gap-2 text-sm text-ink-soft">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lamp" aria-hidden />
              A real call at a five-department car dealership. Voices re-recorded, names removed.
            </p>
          </div>
        ) : null}
      </div>

      <div className="border-y border-line bg-white">
        <dl className="mx-auto grid max-w-[1240px] divide-y divide-line px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {proof.map((p) => (
            <div key={p.figure} className="py-7 md:px-8 md:first:pl-0 md:last:pr-0">
              <dt className="sr-only">{p.label}</dt>
              <dd>
                <span className="block font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-ink">
                  {p.figure}
                </span>
                <span className="mt-1 block text-[0.9375rem] leading-snug text-ink-soft">{p.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
