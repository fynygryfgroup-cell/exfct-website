import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Evidence Docket — RTFCT',
  description: 'The RTFCT evidence docket: proof pack artifacts, ledger specifications, and the sample contractual record.',
}

const GOLD = '#C9A227'

const DOCKET = [
  {
    heading: 'Proof Pack',
    body: 'The downloadable artifact set an auditor or opposing counsel would ask for: the ledger specification, the retention anchor, and the sample contractual record below.',
  },
  {
    heading: 'Ledger Specification',
    body: 'SHA3-256 signing and chaining over every captured inference event, producing court-ready artifacts whose integrity is verifiable without RTFCT.',
  },
  {
    heading: 'Retention Anchor',
    body: 'A mandatory 1,095-day (three-year) immutable retention window on every record, matching the longest common discovery horizon across covered jurisdictions.',
  },
  {
    heading: 'Jurisdiction Mapping',
    body: 'Each policy wave states which obligations it satisfies, so a record can be traced from an inference call to the specific rule it evidences.',
  },
]

const DOWNLOADS = [
  { label: 'Sample MSA (PDF)', href: '/how-to/sample-msa' },
  { label: 'Sample SLA (PDF)', href: '/how-to/sample-sla' },
  { label: 'Sample WLA (PDF)', href: '/how-to/sample-wla' },
]

export default function EvidenceDocketPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif] min-h-full">
      <section className="px-8 lg:px-20 pt-16 pb-12 max-w-5xl">
        <p className="text-sm font-light tracking-[0.2em] uppercase mb-6" style={{ color: GOLD }}>
          04 — Evidence Docket
        </p>
        <h1 className="uppercase font-light leading-[1.08] mb-6 text-[clamp(2rem,4.5vw,3.5rem)]">
          The Evidence Docket
        </h1>
        <p className="text-lg font-normal text-white/70 max-w-3xl leading-relaxed">
          Everything RTFCT produces is designed to be handed to a regulator, an auditor, or a court
          without translation. The docket is where those artifacts and their specifications live.
        </p>
      </section>

      <section className="px-8 lg:px-20 pb-16">
        <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {DOCKET.map((s) => (
            <div key={s.heading} className="border-t pt-6" style={{ borderColor: 'rgba(201,162,39,0.35)' }}>
              <h2 className="text-lg font-light uppercase mb-4 leading-snug" style={{ color: GOLD }}>
                {s.heading}
              </h2>
              <p className="text-sm font-normal text-white/70 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-5xl p-6" style={{ background: '#0A0A1A', border: '1px solid #1A1A1A' }}>
          <p className="text-[12px] uppercase tracking-[0.14em] mb-4" style={{ color: GOLD }}>
            Download
          </p>
          <ul className="flex flex-col gap-3">
            {DOWNLOADS.map((d) => (
              <li key={d.href}>
                <a
                  href={d.href}
                  download
                  className="text-sm uppercase tracking-[0.14em] underline"
                  style={{ color: GOLD }}
                >
                  {d.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-white/70 mt-6">
            Vault specifications are documented on the{' '}
            <Link href="/product/vlt" className="underline" style={{ color: GOLD }}>
              VLT product page
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  )
}
