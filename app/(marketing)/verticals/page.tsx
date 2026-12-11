"use client"

import Link from "next/link"
import { PageBanner } from '@/components/templates'

const verticals = [
  {
    name: "Legal",
    href: "/verticals/legal",
    description: "Governance for law firms, legal departments, and discovery teams, with privilege-safe evidence and matter isolation.",
    regulations: ["ABA Model Rules", "Texas TRAIGA", "eDiscovery", "State bar ethics"],
  },
  {
    name: "Healthcare",
    href: "/verticals/healthcare",
    description: "HIPAA coverage for clinical AI, administrative systems, and patient-facing tools.",
    regulations: ["HIPAA", "HITECH", "Colorado SB 26-189", "FDA AI/ML guidance"],
  },
  {
    name: "Finance",
    href: "/verticals/finance",
    description: "SEC, FINRA, DORA, and MiFID II compliance for trading, advisory, and communication AI.",
    regulations: ["SEC Investment Advisers Act", "FINRA Rule 4511", "DORA (EU)", "MiFID II"],
  },
  {
    name: "Government",
    href: "/verticals/government",
    description: "FedRAMP path, EO 14409, and public-sector AI governance for federal, state, and municipal systems.",
    regulations: ["EO 14409", "FedRAMP path", "FISMA", "FOIA"],
  },
  {
    name: "HR",
    href: "/verticals/hr",
    description: "Employment AI compliance for hiring, evaluation, and workforce management.",
    regulations: ["Illinois AIVIA", "NYC Local Law 144", "EEOC", "California CCPA ADM"],
  },
  {
    name: "EU Standard",
    href: "/eu-coverage",
    description: "Article-by-Article EU AI Act coverage, GDPR alignment, and multi-lingual transparency.",
    regulations: ["EU AI Act", "GDPR", "Conformity assessment", "Post-market monitoring"],
  },
]

export default function VerticalsPage() {
  return (
    <>
      {/* INTERACTIVE WORKBENCH */}
      <section className="border-y border-white/50 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
                INTERACTIVE VERTICAL &amp; JURISDICTION WORKBENCH
              </p>
              <h2 className="std-h2 mb-14">
                MAP YOUR SECTOR TO LIVE CONTROLS
              </h2>
            </div>

            <div className="flex items-center gap-px bg-white/15 self-start" role="group" aria-label="Region toggle">
              {(["us", "eu", "global"] as RegionId[]).map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setSelectedRegion(reg)}
                  aria-pressed={selectedRegion === reg}
                  className={`px-4 py-2 text-[11px] font-light uppercase tracking-[0.18em] transition-colors ${
                    selectedRegion === reg
                      ? "bg-[#C9A227] text-[#050505]"
                      : "bg-[#050505] text-white/70 hover:text-white"
                  }`}
                >
                  {reg.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Vertical Selector Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select vertical">
            {VERTICALS.map((v) => {
              const isSelected = v.id === active.id
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedVertical(v.id)}
                  className={`border px-4 py-2.5 text-xs font-light uppercase tracking-[0.16em] transition-colors ${
                    isSelected
                      ? "border-[#C9A227] bg-[#050505] text-[#C9A227]"
                      : "border-white/50 bg-[#050505] text-white/70 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {v.label}
                </button>
              )
            })}
          </div>

          {/* Workbench Output Panel */}
          <div className="border border-white/50 bg-[#050505] p-8 space-y-8">
            <div className="flex flex-col gap-4 border-b border-white/50 pb-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <p className="text-[10px] font-light uppercase tracking-[0.2em] text-[#C9A227]">
                  {active.label.toUpperCase()} · {selectedRegion.toUpperCase()} POSTURE
                </p>
                <p className="mt-4 font-montserrat text-sm font-light leading-relaxed text-prague-bone/60">
                  {resource.detail}
                </p>
              </div>
              <div className="border border-white/50 bg-[#050505] px-4 py-3 text-left lg:text-right shrink-0">
                <p className="text-[10px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
                  RETENTION FLOOR
                </p>
                <p className="mt-1 text-xs font-normal text-white">{active.retentionDays}</p>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[11px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
                  ACTIVE STATUTORY TRIGGERS ({selectedRegion.toUpperCase()})
                </p>
                <ul className="space-y-3">
                  {active.triggers[selectedRegion].map((trigger) => (
                    <li
                      key={trigger}
                      className="border-l border-white/50 pl-4 text-sm font-normal leading-relaxed text-white/80"
                    >
                      {trigger}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <p className="text-[11px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
                  4-PRODUCT ARCHITECTURAL MAPPING
                </p>
                <div className="grid gap-px bg-white/15 sm:grid-cols-2">
                  {[
                    { name: "01 · VLT", body: active.products.vlt },
                    { name: "02 · RECORD", body: active.products.record },
                    { name: "03 · CLEARANCE (+)", body: active.products.clearance },
                    { name: "04 · TRIBUNAL", body: active.products.tribunal },
                  ].map((prod) => (
                    <div key={prod.name} className="bg-[#050505] p-4 space-y-2">
                      <p className="text-[10px] font-light uppercase tracking-[0.18em] text-[#C9A227]">
                        {prod.name}
                      </p>
                      <p className="text-xs font-normal leading-relaxed text-white/75">{prod.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-normal text-white/75">
                <span className="uppercase tracking-[0.14em] text-[#C9A227]">Suggested Configuration: </span>
                {active.recommendedTier}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href={active.href} className="prague-btn">
                  <span className="a-btn-line" aria-hidden="true" />
                  OPEN SECTOR DOSSIER →
                </Link>
                <Link href={active.plansQuery} className="prague-btn">
                  <span className="a-btn-line" aria-hidden="true" />
                  LICENSING &amp; PLANS →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL VERTICAL CARDS */}
      <section className="std-band">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
            CANONICAL SECTORS
          </p>
          <h2 className="std-h2 mb-14">
            SECTOR ENFORCEMENT DOSSIERS
          </h2>
          <div className="grid gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-3">
            {VERTICALS.map((v) => (
              <div key={v.id} className="bg-[#050505] p-8 flex flex-col">
                <p className="text-[10px] font-light uppercase tracking-[0.2em] text-[#C9A227] mb-3">
                  VERTICAL
                </p>

                <div className="mb-6">
                  <p className="font-montserrat text-[10px] tracking-wider uppercase text-prague-bronze-deep mb-2">
                    PRIMARY REGULATIONS
                  </p>
                  <ul className="space-y-1">
                    {v.regulations.map((reg) => (
                      <li key={reg} className="flex items-start gap-2 text-sm text-prague-bone/50">
                        <span className="text-prague-gold mt-1 flex-shrink-0 text-[8px]">&#9679;</span>
                        {reg}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href={v.href} className="prague-btn">
                  <span className="a-btn-line" />
                  OPEN ENFORCEMENT DOSSIER
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            FIND YOUR VERTICAL
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Your sector. Your coverage. Structurally covered.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Whether municipal, state, financial, healthcare, or legal, RTFCT Clearance provides structural coverage for industries where failure has consequences.
          </p>
          <Link href="/resources" className="prague-btn">
            <span className="a-btn-line" />
            OPEN INTELLIGENCE LIBRARY
          </Link>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="px-8 py-16 text-center text-xs uppercase tracking-[0.18em] text-white/50">
            Loading vertical workbench...
          </div>
        }
      >
        <VerticalsWorkbench />
      </Suspense>

      <footer className="border-t border-white/50 bg-[#050505] px-8 py-6 lg:px-20">
        <p className="mx-auto max-w-6xl text-xs font-normal leading-relaxed text-white/60">
          INFORMATIONAL ARCHITECTURAL GUIDANCE ONLY: Sector summaries and regulatory mappings on this page are
          provided for general informational purposes under the EXFCT Website Terms of Use. CIVITAS GROUP LLC d/b/a
          EXFCT is not a law firm and does not provide legal, audit, or regulatory compliance advice. Consult qualified
          legal counsel regarding your organization&apos;s specific obligations.
        </p>
      </footer>
    </main>
  )
}
