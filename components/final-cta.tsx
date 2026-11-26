import Link from "next/link"
import { TalkButton } from "@/components/talk-button"

export function FinalCTA() {
  return (
    <section className="bg-ink px-5 py-20 text-white sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
        <h2 className="text-5xl font-bold leading-[0.98] sm:text-6xl lg:text-7xl">Hear it handle your calls.</h2>
        <div>
          <p className="max-w-md text-lg leading-relaxed text-white/75">
            Thirty minutes. We walk through your calls and show you what your agent would do with them. No long-term
            contract.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/partner-intake"
              className="inline-flex h-12 items-center justify-center rounded-md bg-white px-6 text-base font-semibold text-ink transition-colors hover:bg-blue-100"
            >
              Book a demo
            </Link>
            <TalkButton className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/25 px-6 text-base font-semibold text-white transition-colors hover:border-white/50">
              Talk to our agent now
            </TalkButton>
          </div>
        </div>
      </div>
    </section>
  )
}
