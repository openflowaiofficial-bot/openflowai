import Link from "next/link"

const jobs = [
  {
    title: "Answers the phone",
    body: "Picks up every inbound call, asks what the caller needs, answers it, and books the appointment while they are still on the line. No hold music, no voicemail.",
    href: "/products/ai-voice",
    link: "How voice agents work",
  },
  {
    title: "Calls and texts leads back",
    body: "A form comes in and the lead's phone rings within the minute. Leads who don't pick up get a text, and the conversation carries on wherever they reply.",
    href: "/products/sms-automation",
    link: "How texting works",
  },
  {
    title: "Writes it all down",
    body: "Every call lands in the CRM with a recording, a transcript and a summary. Ask Ora, the built-in assistant, what happened today or tell it what to do next.",
    href: "/products/crm",
    link: "See the CRM",
  },
]

export function Features() {
  return (
    <section className="bg-mist px-5 py-20 text-ink sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="max-w-3xl text-4xl font-bold leading-[1.02] sm:text-5xl">
          One agent team for the work your front desk can&apos;t get to
        </h2>

        <div className="mt-12 border-t border-ink/15">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="grid gap-3 border-b border-ink/15 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-10"
            >
              <h3 className="text-2xl font-semibold sm:text-[1.75rem]">{job.title}</h3>
              <div>
                <p className="max-w-[38rem] text-lg leading-relaxed text-ink-soft">{job.body}</p>
                <Link
                  href={job.href}
                  className="mt-4 inline-block font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
                >
                  {job.link}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
