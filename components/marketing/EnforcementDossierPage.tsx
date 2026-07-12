import Link from "next/link"

export interface CoverageItem {
  title: string
  requirement: string
  solution: string
  coverage: string
}

export interface FeatureItem {
  title: string
  description: string
}

export interface CalloutSection {
  heading: string
  body: string[]
  cta: {
    label: string
    href: string
  }
}

export interface EnforcementDossier {
  eyebrow: string
  title: string
  subtitle: string
  context: string
  dates: string[]
  scope: string
  coverageHeading: string
  coverageIntro: string
  coverageItems: CoverageItem[]
  features: FeatureItem[]
  pricing: {
    label: string
    base: string
    perSystem: string
    note: string
  }
  included: string[]
  compliance: {
    heading: string
    body: string
  }
  vanguard: {
    heading: string
    body: string
    ctaLabel: string
  }
  callouts?: CalloutSection[]
  customPolicy: {
    body: string
  }
}

const ctaClass =
  "inline-flex items-center justify-center border border-prague-gold px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5"

export default function EnforcementDossierPage({
  dossier,
}: {
  dossier: EnforcementDossier
}): JSX.Element {
  return (
    <main className="bg-prague-obsidian font-montserrat text-prague-bone">
      <section className="flex min-h-[70vh] items-center px-8 py-24 lg:px-20">
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-6 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            {dossier.eyebrow}
          </p>
          <h1 className="max-w-5xl text-5xl font-light leading-tight text-white lg:text-7xl">
            {dossier.title}
          </h1>
          <p className="mt-8 max-w-3xl text-xl font-light leading-relaxed text-prague-bone/70 lg:text-2xl">
            {dossier.subtitle}
          </p>
        </div>
      </section>

      <section className="border-y border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              THE REGULATORY CONTEXT
            </p>
            <p className="text-lg font-light leading-relaxed text-prague-bone/70">
              {dossier.context}
            </p>
            <div className="mt-12 border-l border-prague-gold pl-6">
              <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
                SCOPE
              </p>
              <p className="text-sm font-light leading-relaxed text-prague-bone/60">
                {dossier.scope}
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              KEY ENFORCEMENT DATES
            </p>
            <div className="space-y-3">
              {dossier.dates.map((date) => {
                const splitAt = date.indexOf(":")
                const timing = splitAt === -1 ? date : date.slice(0, splitAt)
                const detail = splitAt === -1 ? "" : date.slice(splitAt + 1).trim()

                return (
                  <div
                    key={date}
                    className="border border-prague-slate/50 p-4"
                  >
                    <p className="text-xs font-light uppercase tracking-[0.15em] text-prague-gold">
                      {timing}
                    </p>
                    {detail && (
                      <p className="mt-2 text-sm font-light leading-relaxed text-prague-bone/60">
                        {detail}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            {dossier.coverageHeading}
          </p>
          <h2 className="max-w-4xl text-4xl font-light leading-tight text-white lg:text-5xl">
            {dossier.coverageIntro}
          </h2>

          <div className="mt-14 space-y-6">
            {dossier.coverageItems.map((item) => (
              <article
                key={item.title}
                className="border border-prague-slate/50 p-6 lg:p-8"
              >
                <h3 className="text-xl font-light leading-snug text-white lg:text-2xl">
                  {item.title}
                </h3>
                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <div>
                    <p className="text-[10px] font-light uppercase tracking-[0.18em] text-prague-gold">
                      REQUIREMENT
                    </p>
                    <p className="mt-2 text-sm font-light leading-relaxed text-prague-bone/60">
                      {item.requirement}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-light uppercase tracking-[0.18em] text-prague-gold">
                      RTFCT SOLUTION
                    </p>
                    <p className="mt-2 text-sm font-light leading-relaxed text-prague-bone/60">
                      {item.solution}
                    </p>
                  </div>
                </div>
                <p className="mt-6 border-t border-prague-slate/30 pt-4 text-xs font-light uppercase tracking-[0.15em] text-prague-gold">
                  COVERAGE: {item.coverage}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            ADDITIONAL FEATURES
          </p>
          <h2 className="text-4xl font-light leading-tight text-white lg:text-5xl">
            Structural capabilities for the full evidentiary chain.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dossier.features.map((feature) => (
              <article
                key={feature.title}
                className="border border-prague-slate/50 p-6"
              >
                <h3 className="text-sm font-light uppercase tracking-[0.12em] text-prague-gold">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-prague-bone/60">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 py-20 lg:px-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border border-prague-gold/60 p-8 lg:p-10">
            <p className="text-xs font-light uppercase tracking-[0.18em] text-prague-gold">
              PRICING
            </p>
            <h2 className="mt-5 text-2xl font-light text-white">
              {dossier.pricing.label}
            </h2>
            <p className="mt-6 text-4xl font-light text-white">
              {dossier.pricing.base}
            </p>
            <p className="mt-2 text-sm font-light text-prague-bone/60">
              {dossier.pricing.perSystem}
            </p>
            <p className="mt-8 border-t border-prague-slate/30 pt-5 text-xs font-light leading-relaxed text-prague-bone/50">
              {dossier.pricing.note}
            </p>
          </div>

          <div>
            <p className="mb-5 text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              WHAT IS INCLUDED
            </p>
            <div className="grid gap-x-8 gap-y-3 md:grid-cols-2">
              {dossier.included.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 bg-prague-gold" />
                  <p className="text-sm font-light leading-relaxed text-prague-bone/60">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            {dossier.compliance.heading}
          </p>
          <p className="mt-6 text-xl font-light leading-relaxed text-prague-bone/70">
            {dossier.compliance.body}
          </p>
          <Link href="/vanguard" className={`${ctaClass} mt-10`}>
            BEGIN ONBOARDING
          </Link>
        </div>
      </section>

      <section className="px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-4xl border border-prague-gold/50 p-8 text-center lg:p-12">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            {dossier.vanguard.heading}
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-base font-light leading-relaxed text-prague-bone/60">
            {dossier.vanguard.body}
          </p>
          <Link href="/vanguard" className={`${ctaClass} mt-8`}>
            {dossier.vanguard.ctaLabel}
          </Link>
        </div>
      </section>

      {dossier.callouts?.map((callout) => (
        <section
          key={callout.heading}
          className="border-t border-prague-slate/30 px-8 py-20 lg:px-20"
        >
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
              {callout.heading}
            </p>
            <div className="mt-5 space-y-4">
              {callout.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base font-light leading-relaxed text-prague-bone/60"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <Link href={callout.cta.href} className={`${ctaClass} mt-8`}>
              {callout.cta.label}
            </Link>
          </div>
        </section>
      ))}

      <section className="border-t border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            CUSTOM POLICY INGESTION
          </p>
          <p className="mt-5 text-base font-light leading-relaxed text-prague-bone/60">
            {dossier.customPolicy.body}
          </p>
          <Link href="/contact" className={`${ctaClass} mt-8`}>
            LEARN ABOUT DEDICATED SUBSTRATE
          </Link>
        </div>
      </section>
    </main>
  )
}
