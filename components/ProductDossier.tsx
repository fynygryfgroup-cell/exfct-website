"use client"
import type { ReactNode } from 'react'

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
  /** PRE-ORDER / ROADMAP status label (blood orange). */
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

function DossierHeading({ children }: { children: ReactNode }) {
  return <h2 className="rtfct-header-md">{children}</h2>
}

// Enterprise dossier layout for the six product pages: standardized gold subtitle,
// uppercase H1, then WHAT IT IS / OVERVIEW / TECHNICAL SPECIFICATION / USE CASES.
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
      <section className="rtfct-section max-w-5xl">
        <p className="rtfct-eyebrow">{subtitle}</p>
        <h1 className="rtfct-header-xl">{title}</h1>
        {statusLabel && (
          <p className="text-[12px] uppercase tracking-[0.15em] mt-5" style={{ color: ORANGE }}>
            {statusLabel}
          </p>
        )}
      </section>

      <section className="rtfct-section max-w-5xl">
        <DossierHeading>What It Is</DossierHeading>
        <p className="rtfct-body-lg">{whatItIs}</p>
      </section>

      <section className="rtfct-section max-w-5xl">
        <DossierHeading>Overview</DossierHeading>
        <div className="rtfct-body-md space-y-4">{overview}</div>
      </section>

      <section className="rtfct-section max-w-5xl">
        <DossierHeading>Technical Specification & Key Features</DossierHeading>
        <dl className="max-w-3xl">
          {features.map((f) => (
            <div key={f.term} className="border-t py-5" style={{ borderColor: HAIRLINE }}>
              <dt className="text-sm font-light uppercase tracking-[0.12em] text-white">{f.term}</dt>
              <dd className="mt-2 text-base font-normal text-white/70 leading-relaxed">{f.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {callout && (
        <section className="rtfct-section max-w-5xl">
          <div className="border y-1" style={{ borderColor: HAIRLINE }}>
            <DossierHeading>{callout.heading}</DossierHeading>
            <div className="rtfct-body-md">{callout.body}</div>
          </div>
        </section>
      )}

      <section className="rtfct-section max-w-5xl">
        <DossierHeading>Use Cases</DossierHeading>
        <dl className="max-w-3xl">
          {useCases.items.map((f) => (
            <div key={f.term} className="border-t py-5" style={{ borderColor: HAIRLINE }}>
              <dt className="text-sm font-light uppercase tracking-[0.12em] text-white">{f.term}</dt>
              <dd className="mt-2 text-base font-normal text-white/70 leading-relaxed">{f.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {actions && <section className="rtfct-section max-w-5xl">{actions}</section>}

      {children}
    </main>
  )
}
