import Link from "next/link"
import { Sparkles, Check } from "lucide-react"

const points = [
  "Calls and texts become leads with no manual entry",
  "Ora books, texts, and launches campaigns on command",
  "Pipelines, conversations, and calendar in one place",
]

export function CrmShowcase() {
  return (
    <section className="bg-mist px-5 py-20 text-ink sm:px-8 md:py-28">

      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        {/* Copy */}
        <div>
          <h2 className="text-4xl font-bold leading-[1.02] sm:text-5xl">
            One CRM for every lead, and an assistant you just talk to
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            Every call and text your AI handles becomes a lead automatically. Then Ora, your built-in assistant, books
            appointments, texts customers, and runs campaigns when you ask.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-base text-ink">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link
              href="/products/crm"
              className="inline-flex h-12 items-center justify-center rounded-md bg-brand px-6 text-base font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Explore the CRM
            </Link>
          </div>
        </div>

        {/* Ora mini chat */}
        <div className="mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_30px_60px_-30px_rgba(6,28,36,0.35)]">
            <div className="flex items-center gap-2 border-b border-gray-200 px-5 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="text-sm font-semibold text-gray-900">Ora, your assistant</div>
            </div>
            <div className="space-y-3 p-5">
              <Bubble out>Book Mike a walkthrough Thursday at 10</Bubble>
              <Bubble>
                Thursday 10:00 AM is open — booked it and synced it to your calendar. Want me to text Mike a
                confirmation?
              </Bubble>
              <Bubble out>yes</Bubble>
              <Bubble>Sent. He&apos;s on the calendar and moved to &ldquo;Showing Scheduled.&rdquo;</Bubble>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Bubble({ out, children }: { out?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex ${out ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
          out ? "rounded-br-md bg-blue-600 text-white" : "rounded-bl-md border border-gray-200 bg-gray-50 text-gray-800"
        }`}
      >
        {children}
      </div>
    </div>
  )
}
