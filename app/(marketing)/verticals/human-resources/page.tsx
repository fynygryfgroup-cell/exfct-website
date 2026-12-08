import type { Metadata } from "next"
import Link from "next/link"
import { PageBanner } from "@/components/templates"

export const metadata: Metadata = {
  title: "Human Resources & Employment AI — EXFCT Verticals",
  description:
    "Automated hiring, promotion, and workforce AI under active statutory scrutiny across Illinois HB 3773, NYC Local Law 144, Colorado SB 26-189, California 1,460-day retention, and EU AI Act Annex III.",
}

const STATUTORY_MANDATES = [
  {
    name: "Illinois HB 3773 & NYC Local Law 144 (In Force)",
    detail:
      "Mandatory notice to candidates and employees when AI evaluates applicants or employment decisions, plus bias-audit documentation.",
  },
  {
    name: "Colorado SB 26-189 (Effective January 1, 2027)",
    detail:
      "Statutory notice, pre-decision disclosure, and human-review opt-out obligations for consequential Automated Decision-Making Technology (ADMT) in employment.",
  },
  {
    name: "California 4-Year Employment Record Retention",
    detail:
      "Extended 1,460-day statutory preservation requirements for automated hiring and personnel decision records.",
  },
  {
    name: "EU AI Act Annex III (High-Risk Employment Systems)",
    detail:
      "Strict logging (Article 12), human oversight (Article 14), and conformity documentation for AI systems used in recruitment and workforce management.",
  },
]

const TECHNICAL_CONTROLS = [
  {
    product: "Clearance (+) — Pre-Decision Disclosure & Bias Guardrails",
    detail:
      "Intercepts inbound candidate prompts and outbound scoring completions inline at inference time—enforcing protected-attribute redaction rules, appending mandatory statutory applicant notices, and routing flagged edge cases to human HR reviewers prior to delivery.",
  },
  {
    product: "Tribunal — Autonomous Recruiting Agent Guard",
    detail:
      "Governs multi-step HR agents inside applicant tracking workflows, gating automated candidate rejections, interview scheduling mutations, and ranking tool calls before execution.",
  },
  {
    product: "VLT + Record — 1,460-Day Immutable Evidentiary Chain",
    detail:
      "Captures every model version, policy evaluation matrix, and human override without runtime inference latency impact into a SHA3-256 hash-chained Machine-Readable Artifact (MRA) sealed for 1,460 days (4 years) to support regulatory audits and employment litigation defense.",
  },
]

const STAKES_ROWS = [
  {
    without: "Unlogged automated candidate rejections",
    withExfct: "Complete SHA3-256 decision lineage per applicant",
  },
  {
    without: "Missing statutory notices & opt-out records",
    withExfct: "Automated inline disclosure tagging via Clearance",
  },
  {
    without: "Standard 30-day log rotation",
    withExfct: "1,460-day immutable VLT statutory retention",
  },
  {
    without: "Uncontrolled ATS agent actions",
    withExfct: "Pre-action execution gating via Tribunal",
  },
]

export default function HumanResourcesVerticalPage(): JSX.Element {
  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white">
      <PageBanner
        size="sub"
        eyebrow="SECTOR INTELLIGENCE · HUMAN RESOURCES & EMPLOYMENT AI"
        title="HUMAN RESOURCES & EMPLOYMENT AI"
        tagline="US · EU · GLOBAL"
      />

      <section className="px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-5xl space-y-6">
          <p className="text-xl font-light leading-relaxed text-white/85 lg:text-2xl">
            Automated hiring, promotion, and workforce AI under active statutory scrutiny.
          </p>
          <p className="text-sm font-normal leading-relaxed text-white/65">
            Delivers verifiable technical controls, inline policy enforcement, and tamper-evident cryptographic audit
            trails across automated recruiting, resume screening, candidate scoring, promotion, and termination
            workflows.
          </p>
        </div>
      </section>

      <section className="border-t border-white/15 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-5xl space-y-8">
          <div>
            <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
              STATUTORY LANDSCAPE
            </p>
            <h2 className="text-2xl font-light uppercase leading-tight text-white lg:text-3xl">
              THE REGULATORY CONVERGENCE ON EMPLOYMENT AI
            </h2>
            <p className="mt-4 text-sm font-normal leading-relaxed text-white/65">
              Automated decision-making in recruiting, resume screening, candidate scoring, promotion, and termination
              triggers overlapping statutory mandates across U.S. states and the European Union:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-white/15 md:grid-cols-2">
            {STATUTORY_MANDATES.map((item) => (
              <div key={item.name} className="bg-[#0A0A1A] p-6 space-y-3">
                <h3 className="text-sm font-normal uppercase tracking-[0.1em] text-[#C9A227]">{item.name}</h3>
                <p className="text-sm font-normal leading-relaxed text-white/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/15 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-5xl space-y-8">
          <div>
            <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
              ARCHITECTURE
            </p>
            <h2 className="text-2xl font-light uppercase leading-tight text-white lg:text-3xl">
              HOW EXFCT ENFORCES TECHNICAL CONTROLS
            </h2>
          </div>

          <div className="space-y-4">
            {TECHNICAL_CONTROLS.map((ctrl) => (
              <div key={ctrl.product} className="border border-white/15 bg-[#0A0A1A] p-6 space-y-2">
                <h3 className="text-sm font-normal uppercase tracking-[0.12em] text-[#C9A227]">
                  {ctrl.product}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-white/75">{ctrl.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/15 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-5xl space-y-8">
          <div>
            <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
              OPERATIONAL COMPARISON
            </p>
            <h2 className="text-2xl font-light uppercase leading-tight text-white lg:text-3xl">
              THE STAKES
            </h2>
          </div>

          <div className="overflow-x-auto border border-white/15">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#C9A227]/40 bg-[#0A0A1A]">
                  <th className="p-4 text-[11px] font-light uppercase tracking-[0.16em] text-white/70">
                    WITHOUT EXFCT
                  </th>
                  <th className="p-4 text-[11px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    WITH EXFCT
                  </th>
                </tr>
              </thead>
              <tbody>
                {STAKES_ROWS.map((row) => (
                  <tr key={row.without} className="border-b border-white/10">
                    <td className="p-4 text-sm font-normal text-white/60">{row.without}</td>
                    <td className="p-4 text-sm font-normal text-white">{row.withExfct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border border-[#C9A227]/40 bg-[#0A0A1A] p-6 space-y-5">
            <p className="text-sm font-normal leading-relaxed text-white/85">
              <span className="uppercase tracking-[0.12em] text-[#C9A227]">Recommended Deployment:</span> Firm +
              Clearance ($16,100/mo) or Enterprise + Clearance + Tribunal ($35,000/mo) with 1,460-day VLT retention.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/exposure" className="prague-btn">
                <span className="a-btn-line" aria-hidden="true" />
                MAP YOUR HR EXPOSURE →
              </Link>
              <Link href="/plans?tier=firm&clearance=true" className="prague-btn">
                <span className="a-btn-line" aria-hidden="true" />
                LICENSING &amp; PLANS →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/15 bg-[#0A0A1A] px-8 py-6 lg:px-20">
        <p className="mx-auto max-w-5xl text-xs font-normal leading-relaxed text-white/60">
          INFORMATIONAL ARCHITECTURAL GUIDANCE ONLY: This vertical brief is provided for general informational
          purposes under the EXFCT Website Terms of Use. CIVITAS GROUP LLC d/b/a EXFCT is not a law firm and does
          not provide legal, audit, or regulatory compliance advice. Consult qualified legal counsel regarding your
          organization&apos;s specific obligations.
        </p>
      </footer>
    </main>
  )
}
