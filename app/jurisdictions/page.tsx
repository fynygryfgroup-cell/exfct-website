import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Jurisdictions — RTFCT',
  description:
    'The global regulatory patchwork: EU AI Act, US federal rules, and 50 state laws — and how RTFCT unifies structural compliance across all of them.',
}

interface Jurisdiction {
  region: string
  law: string
  status: string
  penalty: string
  detail: string
  accent?: boolean
}

const JURISDICTIONS: Jurisdiction[] = [
  {
    region: 'EUROPEAN UNION',
    law: 'EU AI Act',
    status: 'HIGH-RISK ENFORCEMENT: DEC 2027',
    penalty: '€35M OR 7% OF GLOBAL TURNOVER',
    detail:
      'Tier-1 prohibitions already in force. Revenue-based penalties apply to any operator whose AI systems touch EU residents, regardless of where the operator sits.',
    accent: true,
  },
  {
    region: 'UNITED STATES · FEDERAL',
    law: 'Executive Order 14409',
    status: 'REVIEW WINDOW: JUN 2, 2026',
    penalty: 'PERMANENT FEDERAL RECORD',
    detail:
      'The "voluntary" 30-day federal review places model documentation into the permanent record. Absence of history becomes evidence of negligence.',
  },
  {
    region: 'COLORADO',
    law: 'SB 24-205',
    status: 'IN EFFECT',
    penalty: '$20,000 PER VIOLATION · UNCAPPED',
    detail:
      'The first comprehensive US state AI law. Per-violation, uncapped exposure — a single high-risk decision can eclipse a full year of structural coverage.',
    accent: true,
  },
  {
    region: 'CALIFORNIA',
    law: 'SB 942 / AB 2013',
    status: 'PHASED · 2026',
    penalty: 'PER-DAY CIVIL PENALTIES',
    detail:
      'Transparency and training-data disclosure obligations with escalating daily penalties for non-compliance.',
  },
  {
    region: 'ILLINOIS · TEXAS · UTAH',
    law: 'State AI & Biometric Statutes',
    status: 'STAGGERED EFFECTIVE DATES',
    penalty: 'INCOMPATIBLE DEFINITIONS',
    detail:
      'No two states define an "AI system", a "consequential decision", or a "deployer" the same way. There is no federal preemption to reconcile them.',
  },
  {
    region: 'THE PATCHWORK',
    law: '50+ Overlapping Regimes',
    status: 'NO PREEMPTION',
    penalty: 'COMPOUNDING EXPOSURE',
    detail:
      'Every jurisdiction adds a new definition, a new anchor date, and a new penalty schedule. Policy documents cannot keep pace. Structure can.',
  },
]

const UNIFIERS = [
  {
    title: 'ONE STRUCTURAL ANCHOR',
    body: 'RTFCT enforces controls at inference time, not on paper. A single interceptor layer satisfies the strictest common denominator across every regime.',
  },
  {
    title: '1,095-DAY EVIDENCE LEDGER',
    body: 'Court-ready, cryptographically-signed records of every AI interaction — the retention floor that survives EU, federal, and state discovery alike.',
  },
  {
    title: 'JURISDICTION-AWARE POLICY',
    body: 'Versioned policy waves map each regulation to concrete enforcement rules, so a new state law is a configuration change, not a re-architecture.',
  },
]

export default function JurisdictionsPage() {
  return (
    <main className="bg-[#090909] text-white font-['Montserrat',sans-serif]">
      {/* HERO */}
      <section className="min-h-[70vh] flex flex-col justify-center items-center px-8 lg:px-20 py-24 text-center">
        <p className="text-[#e6ce7e] text-sm font-light tracking-[0.2em] uppercase mb-6">
          The Global Patchwork
        </p>
        <h1 className="uppercase font-light leading-[1.08] mb-6 text-[clamp(2.5rem,5vw,4rem)] max-w-5xl">
          Explore the Jurisdictions
        </h1>
        <p className="text-lg lg:text-xl font-normal text-white/70 max-w-3xl leading-relaxed">
          EU AI Act. US federal rules. Fifty state laws. No two are the same — and none of
          them wait. This is the regulatory landscape, and how RTFCT unifies compliance across it.
        </p>
      </section>

      {/* JURISDICTION GRID */}
      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {JURISDICTIONS.map((j) => (
            <article
              key={j.region}
              className="border p-8 flex flex-col h-full"
              style={{
                borderColor: j.accent ? '#cc5500' : 'rgba(53,86,99,0.55)',
                backgroundColor: 'rgba(53,86,99,0.12)',
              }}
            >
              <p
                className="text-xs font-light tracking-[0.18em] uppercase mb-4"
                style={{ color: j.accent ? '#cc5500' : '#e6ce7e' }}
              >
                {j.region}
              </p>
              <h2 className="text-2xl font-light uppercase mb-4 leading-tight">{j.law}</h2>
              <div className="text-[11px] tracking-[0.14em] uppercase text-white/50 mb-1">
                {j.status}
              </div>
              <div className="text-sm tracking-[0.06em] uppercase text-[#e6ce7e] mb-5">
                {j.penalty}
              </div>
              <p className="text-sm font-normal text-white/70 leading-relaxed mt-auto">
                {j.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* HOW RTFCT UNIFIES */}
      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#e6ce7e] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            One Structural Layer
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-tight text-center mb-16 max-w-4xl mx-auto">
            RTFCT unifies the patchwork
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {UNIFIERS.map((u) => (
              <div key={u.title} className="border-t pt-6" style={{ borderColor: 'rgba(230,206,126,0.35)' }}>
                <h3 className="text-lg font-light uppercase mb-4 text-[#e6ce7e] leading-snug">
                  {u.title}
                </h3>
                <p className="text-sm font-normal text-white/70 leading-relaxed">{u.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 lg:px-20 pb-32 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="uppercase font-light text-[clamp(1.6rem,3vw,2.5rem)] leading-tight mb-8">
            Map your exposure across every jurisdiction
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/exposure"
              className="inline-block text-xs tracking-[0.18em] uppercase px-7 py-4 border transition-colors duration-300"
              style={{ color: '#e6ce7e', borderColor: '#e6ce7e' }}
            >
              Calculate Your Risk &rarr;
            </a>
            <a
              href="/coverage"
              className="inline-block text-xs tracking-[0.18em] uppercase px-7 py-4 border transition-colors duration-300 text-white/70"
              style={{ borderColor: 'rgba(255,255,255,0.25)' }}
            >
              Access the Regulatory Feed &rarr;
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
