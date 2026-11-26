const headline = [
  { figure: "1,832", label: "service calls handled" },
  { figure: "935", label: "sales conversations qualified" },
  { figure: "108", label: "appointments booked start to finish" },
]

const counts = [
  ["Appointment scheduling conversations", "837"],
  ["Successful transfers to staff", "551"],
  ["Repeat callers", "622"],
  ["Trade-in opportunities", "27"],
  ["CX-5 inquiries", "176"],
  ["CX-90 inquiries", "65"],
  ["Mazda3 inquiries", "49"],
  ["Calls with positive sentiment", "17.8%"],
  ["Calls with negative sentiment", "1.4%"],
]

const estimates = [
  ["Service gross profit", "$49K", "about 325 repair orders × $300 × 50%"],
  ["Vehicles sold from phone leads", "about 75", "8% of 935 qualified sales calls"],
  ["Sales gross profit", "$187K", "75 vehicles × $2,500"],
]

export function CaseStudies() {
  return (
    <section className="bg-ink px-5 py-20 text-white sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="text-[0.9375rem] text-blue-300">Car dealership, October 2025 to May 2026</p>
            <h2 className="mt-3 text-4xl font-bold leading-[1.02] sm:text-5xl">
              O&apos;Daniel Mazda put an agent on every inbound call
            </h2>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/75">
              Stacy, their voice agent, answers every line: she qualifies sales leads, books service appointments, and
              routes callers to the right department.
            </p>

            <figure className="mt-10 max-w-[34rem] border-l-2 border-lamp pl-5">
              <blockquote className="text-lg leading-relaxed">
                &ldquo;In just a few months it&apos;s booked well over 100 service appointments for us, ranging from quick
                oil changes on brand new CX-5s to complex stuff like check engine diagnostics, brake jobs, transmission
                fluid services, and full inspections on high-mileage vehicles.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-white/60">
                Service Department, O&apos;Daniel Automotive Group
              </figcaption>
            </figure>
          </div>

          <div>
            <dl className="border-t border-white/15">
              {headline.map((h) => (
                <div key={h.label} className="flex items-baseline justify-between gap-6 border-b border-white/15 py-6">
                  <dt className="text-lg text-white/75">{h.label}</dt>
                  <dd className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight sm:text-6xl">
                    {h.figure}
                  </dd>
                </div>
              ))}
            </dl>

            <details className="group mt-6">
              <summary className="cursor-pointer list-none font-semibold text-blue-300 underline decoration-blue-300/30 underline-offset-4 hover:decoration-blue-300 [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">See all the numbers</span>
                <span className="hidden group-open:inline">Hide the numbers</span>
              </summary>

              <table className="mt-6 w-full text-left text-[0.9375rem]">
                <caption className="pb-2 text-left text-sm text-white/60">Actual counts from call records</caption>
                <tbody>
                  {counts.map(([label, value]) => (
                    <tr key={label} className="border-t border-white/10">
                      <th scope="row" className="py-2.5 pr-4 font-normal text-white/75">
                        {label}
                      </th>
                      <td className="py-2.5 text-right font-semibold tabular-nums">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <table className="mt-8 w-full text-left text-[0.9375rem]">
                <caption className="pb-2 text-left text-sm text-white/60">
                  Estimates modeled from call activity, not billed revenue
                </caption>
                <tbody>
                  {estimates.map(([label, value, basis]) => (
                    <tr key={label} className="border-t border-white/10 align-top">
                      <th scope="row" className="py-2.5 pr-4 font-normal text-white/75">
                        {label}
                        <span className="block text-[0.8125rem] text-white/50">{basis}</span>
                      </th>
                      <td className="py-2.5 text-right font-semibold tabular-nums">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
