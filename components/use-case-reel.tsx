import Link from "next/link"
import { VideoPlayer } from "@/components/video-player"
import { USE_CASES } from "@/lib/use-cases"

/** The use-case videos, minus the one already playing in the hero. */
export function UseCaseReel() {
  const cases = USE_CASES.filter((u) => u.video && u.slug !== "receptionist")
  const [lead, ...rest] = cases
  if (!lead?.video) return null

  return (
    <section className="bg-white px-5 py-20 text-ink sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold leading-[1.02] sm:text-5xl">Watch the agents do the job</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              One short video for each kind of agent we run. Real calls where we can show them, clearly labelled demos
              where we can&apos;t.
            </p>
          </div>
          <Link
            href="/use-cases"
            className="shrink-0 font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
          >
            See all six use cases
          </Link>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
          <article>
            <VideoPlayer
              src={lead.video.src}
              poster={lead.video.poster}
              title={lead.title}
              length={lead.video.length}
              trackAs={`home_${lead.slug}`}
              className="ring-1 ring-ink/10"
            />
            <h3 className="mt-5 text-2xl font-semibold">{lead.title}</h3>
            <p className="mt-1 text-lg text-ink-soft">{lead.hook}</p>
            <p className="mt-2 text-sm text-ink-soft">
              {lead.video.source === "real" ? "Real calls, voices re-recorded" : "Demo with a fictional business"}
            </p>
          </article>

          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {rest.map((u) =>
              u.video ? (
                <article key={u.slug}>
                  <VideoPlayer
                    src={u.video.src}
                    poster={u.video.poster}
                    title={u.title}
                    length={u.video.length}
                    trackAs={`home_${u.slug}`}
                    className="ring-1 ring-ink/10"
                  />
                  <h3 className="mt-3 text-lg font-semibold">{u.title}</h3>
                  <p className="mt-0.5 text-[0.9375rem] leading-snug text-ink-soft">{u.hook}</p>
                  <p className="mt-1.5 text-[0.8125rem] text-ink-soft">
                    {u.video.source === "real" ? "Real calls, voices re-recorded" : "Demo with a fictional business"}
                  </p>
                </article>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
