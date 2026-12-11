import type { Metadata } from "next"
import Link from "next/link"
import { PageBanner } from "@/components/templates"
import { ContextRule } from '@/components/standard'

export const metadata: Metadata = {
  title: "Enforcement Calendar — EXFCT",
  description:
    "Active and upcoming statutory AI enforcement waves (2026–2028) mapped directly to EXFCT VLT, Record, Clearance (+), and Tribunal.",
}

const ENFORCEMENT_WAVES = [
  {
    name: "NOW",
    period: "Q3 2026",
    items: [
      "VLT Foundation",
      "Evidentiary Export",
      "Community Substrate",
      "Founder Pass",
    ],
  },
  {
    name: "NEAR",
    period: "Q4 2026-Q1 2027",
    items: [
      "Clearance Core - US State AI laws (waitlist)",
      "Clearance EU",
      "Clearance HIPAA",
      "Clearance Legal",
      "Clearance Financial",
      "White-label partner program",
    ],
  },
  {
    name: "HORIZON",
    period: "2027+",
    items: [
      "Sovereign Vault",
      "Clearance Federal (FedRAMP/CMMC/ITAR)",
      "International jurisdictions (UK, Canada, Brazil)",
      "AI agent chain-of-custody",
      "Open evidentiary standard",
    ],
  },
]

export default function RoadmapPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      <PageBanner size="section" eyebrow={"Roadmap"} title={"The enforcement calendar."} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <p className="mx-auto max-w-3xl text-xl font-light leading-relaxed text-white/70">{"These are not projections. These are statutory dates. Every organization deploying AI in these jurisdictions will face one or more of these waves."}</p>
      </section>

      <section className="border-t border-white/50 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
              STATUTORY TIMELINE · 2026–2028
            </p>
            <h2 className="std-h2 mb-14">
              ACTIVE &amp; UPCOMING ENFORCEMENT WAVES
            </h2>
          </div>

          <div className="space-y-4">
            {ENFORCEMENT_WAVES.map((item) => (
              <article key={item.wave} className="border border-white/50 bg-[#050505] p-6 space-y-3">
                <p className="text-xs font-normal uppercase tracking-[0.18em] text-[#C9A227]">{item.wave}</p>
                <p className="text-sm font-normal leading-relaxed text-white/85">
                  <span className="uppercase tracking-[0.12em] text-white/55">Mandates: </span>
                  {item.mandates}
                </p>
                <p className="text-sm font-normal leading-relaxed text-white/80">
                  <span className="uppercase tracking-[0.12em] text-[#C9A227]">EXFCT Coverage: </span>
                  {item.coverage}
                </p>
                <h2 className="mt-3 text-2xl font-light text-white">
                  {horizon.period}
                </h2>
                <ul className="mt-8 space-y-4 border-t border-[#1A1A1A]/50 pt-6">
                  {horizon.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm font-light leading-relaxed text-[#FFFFFF]/70"
                    >
                      <span className="text-[#C9A227]">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/50 px-8 py-16 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <p className="mb-3 text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">
              COVERAGE POSTURE
            </p>
            <h2 className="std-h2 mb-14">
              SECTOR &amp; FEDERAL COVERAGE POSTURE
            </h2>
          </div>

          <div className="overflow-x-auto border border-white/50">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/50 bg-[#050505]">
                  <th className="p-4 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    REGULATORY DOMAIN
                  </th>
                  <th className="p-4 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    GOVERNING FRAMEWORKS
                  </th>
                  <th className="p-4 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    EXFCT ARCHITECTURE
                  </th>
                  <th className="p-4 text-[10px] font-light uppercase tracking-[0.16em] text-[#C9A227]">
                    STATUS
                  </th>
                </tr>
              </thead>
              <tbody>
                {COVERAGE_POSTURE.map((row) => (
                  <tr key={row.domain} className="border-b border-white/50 last:border-b-0">
                    <td className="p-4 text-sm font-normal text-white">{row.domain}</td>
                    <td className="p-4 text-sm font-normal text-white/75">{row.frameworks}</td>
                    <td className="p-4 text-sm font-normal text-white/80">{row.architecture}</td>
                    <td className="p-4 text-xs font-normal uppercase tracking-[0.1em] text-[#C9A227]">
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 text-center lg:px-20">
        <ContextRule className="mx-auto mb-16 max-w-5xl" />
        <div className="mx-auto max-w-4xl space-y-6">
          <p className="text-xs font-light uppercase tracking-[0.18em] text-[#C9A227]">NEXT MILESTONE</p>
          <h2 className="std-h2 mb-14">
            WAVE 3 (COLORADO SB 26-189) TAKES EFFECT JANUARY 1, 2027.
          </h2>
          <p className="text-[#FFFFFF]/60 mb-16 max-w-3xl mx-auto text-center">
            These principles guide every decision about what we build and when we ship it.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: '01',
                title: 'DATE-DRIVEN, NOT FEATURE-DRIVEN',
                desc: 'Milestones are tied to regulatory enforcement dates, not internal targets. We ship when you need it, not when we want to.'
              },
              {
                num: '02',
                title: 'STRUCTURAL FIRST',
                desc: 'Every feature must provide structural coverage, not just aspirational governance. If it cannot be enforced at inference time, we do not build it.'
              },
              {
                num: '03',
                title: 'TAMPER-EVIDENT BY DEFAULT',
                desc: 'Every artifact, every log, every record is generated with the assumption that it will be used in litigation. No exceptions.'
              },
              {
                num: '04',
                title: 'BACKWARDS COMPATIBLE',
                desc: 'Existing customers automatically inherit new coverage. No migration required. No disruption to your evidentiary chain.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#1A1A1A] p-6 text-center">
                <p className="text-[#C9A227] text-2xl font-light mb-4">{item.num}</p>
                <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-3">{item.title}</p>
                <p className="text-sm text-[#FFFFFF]/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CLOSING CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#C9A227] mb-12" />
          <p className="text-[#C9A227] text-sm font-light tracking-widest uppercase mb-4">
            WAVE 2 APPROACHES
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Wave 2 enforcement begins August 2, 2026.
          </h2>
          <a href="/plans" className="prague-btn">
            <span className="a-btn-line" />
            SEE PLANS
            
          </a>
        </div>
      </section>
    </main>
  )
}
