import Link from "next/link"

/** Tools OpenFlow agents are connected to in production today. Names only: no third-party logos. */
const tools = ["GoHighLevel", "Follow Up Boss", "Google Calendar", "Square", "Podio"]

export function WorksWith() {
  return (
    <section className="border-y border-line bg-white px-5 py-14 text-ink sm:px-8">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <p className="max-w-xs shrink-0 text-lg font-semibold leading-snug">
          Works with the calendar and CRM you already run
        </p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3 font-[family-name:var(--font-display)] text-xl xl:text-2xl font-semibold tracking-tight text-ink/55">
          {tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Link
          href="/integrations"
          className="shrink-0 font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
        >
          All integrations
        </Link>
      </div>
    </section>
  )
}
