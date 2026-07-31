import type { ReactNode } from 'react'

const GOLD = '#C9A227'
const ORANGE = '#CC5500'
const HAIRLINE = 'rgba(255,255,255,0.15)'

export interface DossierFeature {
  term: string
  body: string
}

export interface DossierUseCases {
  heading: string
  items: DossierFeature[]
}

export interface ProductDossierProps {
  subtitle: string
  title: string
  /** PRE-ORDER / ROADMAP status label (burnt orange). */
  statusLabel?: string
  whatItIs: string
  overview: ReactNode
  features: DossierFeature[]
  /** Hairline-bounded architectural note (White-Label). */
  callout?: { heading: string; body: ReactNode }
  useCases: DossierUseCases
  /** Demand-capture actions. Navigation links are deliberately absent. */
  actions?: ReactNode
  /** Optional trailing content rendered after actions inside the same <main>. */
  children?: ReactNode
}

// Enterprise dossier layout for the six product pages: gold subtitle, uppercase
// H1, then WHAT IT IS / OVERVIEW / TECHNICAL SPECIFICATION / USE CASES.
export default function ProductDossier({
  subtitle,
  title,
  statusLabel,
  whatItIs,
  overview,
  features,
  callout,
  useCases,
  actions,
  children,
}: ProductDossierProps) {
  return (
    <main className="bg-[#050505] text-white font-montserrat min-h-full">
      <section className="px-8 lg:px-20 pt-16 pb-10 max-w-5xl">
        <p className="text-[13px] uppercase tracking-[0.2em] mb-4" style={{ color: GOLD }}>
          {subtitle}
        </p>
        <h1 className="uppercase font-light leading-[1.08] text-[clamp(2rem,4.5vw,3.5rem)]">
          {title}
        </h1>
        {statusLabel && (
          <p className="text-[12px] uppercase tracking-[0.15em] mt-5" style={{ color: ORANGE }}>
            {statusLabel}
          </p>
        )}
      </section>

      <section className="px-8 lg:px-20 pb-12 max-w-5xl">
        <DossierHeading>What It Is</DossierHeading>
        <p className="text-lg font-normal text-[#F0F0F0]/85 leading-relaxed max-w-3xl">{whatItIs}</p>
      </section>

      <section className="px-8 lg:px-20 pb-12 max-w-5xl">
        <DossierHeading>Overview</DossierHeading>
        <div className="text-base font-normal text-white/70 leading-relaxed max-w-3xl space-y-4">
          {overview}
        </div>
      </section>

      <section className="px-8 lg:px-20 pb-12 max-w-5xl">
        <DossierHeading>Technical Specification &amp; Key Features</DossierHeading>
        <dl className="max-w-3xl">
          {features.map((f) => (
            <div key={f.term} className="border-t py-5" style={{ borderColor: HAIRLINE }}>
              <dt className="text-[13px] uppercase tracking-[0.12em] mb-2" style={{ color: GOLD }}>
                {f.term}
              </dt>
              <dd className="text-sm font-normal text-white/70 leading-relaxed">{f.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {callout && (
        <section className="px-8 lg:px-20 pb-12 max-w-5xl">
          <div
            className="max-w-3xl bg-[#0A0A1A] p-8"
            style={{ border: `1px solid ${HAIRLINE}`, borderLeft: `2px solid ${GOLD}` }}
          >
            <h2 className="text-[13px] uppercase tracking-[0.12em] mb-4" style={{ color: GOLD }}>
              {callout.heading}
            </h2>
            <div className="text-sm font-normal text-white/70 leading-relaxed space-y-3">
              {callout.body}
            </div>
          </div>
        </section>
      )}

      <section className="px-8 lg:px-20 pb-20 max-w-5xl">
        <DossierHeading>{useCases.heading}</DossierHeading>
        <dl className="max-w-3xl">
          {useCases.items.map((u) => (
            <div key={u.term} className="border-t py-5" style={{ borderColor: HAIRLINE }}>
              <dt className="text-[13px] uppercase tracking-[0.12em] mb-2 text-white">{u.term}</dt>
              <dd className="text-sm font-normal text-white/70 leading-relaxed">{u.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {actions && (
        <section className="px-8 lg:px-20 pb-24 max-w-5xl">
          <div className="flex flex-wrap gap-4">{actions}</div>
        </section>
      )}

      {children}
    </main>
  )
}

function DossierHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">{children}</h2>
  )
}
