"use client"

import Link from "next/link"

const verticals = [
  {
    name: "Municipal government",
    description: "AI-powered constituent services, permitting, and public safety systems require transparent, auditable governance. RTFCT provides FOIA-ready artifact generation and public records coverage for municipal AI deployments.",
    tier: "Community S",
    regulations: ["State public records laws", "Local AI ordinances", "EO 14110", "NIST AI RMF"],
  },
  {
    name: "State agency",
    description: "State-level AI deployments face multi-framework coverage obligations from procurement standards to ADMT laws. RTFCT automates jurisdiction-specific enforcement across Colorado SB 24-205, California CCPA, and Texas TRAIGA.",
    tier: "Community M",
    regulations: ["Colorado SB 24-205", "California AB 2013", "Texas TRAIGA", "StateRAMP"],
  },
  {
    name: "Financial services",
    description: "SEC, FINRA, and DORA requirements demand real-time supervision of AI-driven trading, advisory, and communication tools. RTFCT provides structural enforcement with market abuse detection and 1,095-day immutable record retention.",
    tier: "Fortress",
    regulations: ["SEC Investment Advisers Act", "FINRA Rule 4511", "DORA (EU)", "MiFID II"],
  },
  {
    name: "Healthcare",
    description: "HIPAA coverage for AI systems requires PHI detection, redaction, and access logging at inference time. RTFCT structurally enforces privacy rules before AI responses are delivered, with breach notification automation.",
    tier: "Forensic",
    regulations: ["HIPAA Security Rule", "HIPAA Privacy Rule", "Colorado SB 24-205", "HITECH Act"],
  },
  {
    name: "Legal / Forensics",
    description: "Attorney-client privilege, conflict detection, and court-ready evidentiary packages demand the highest standard of AI governance. RTFCT provides client matter isolation with sub-vault architecture and legal hold automation.",
    tier: "Sovereign",
    regulations: ["ABA Model Rules", "State Bar regulations", "eDiscovery standards", "FRE 901/902"],
  },
]

export default function VerticalsPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      {/* HERO */}
      <section className="min-h-[70vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-6">
            VERTICALS
          </p>
          <h1 className="font-montserrat text-5xl lg:text-7xl font-light mb-6 leading-tight">
            Sector intelligence
          </h1>
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 max-w-3xl mx-auto">
            Each industry carries specific evidentiary and coverage requirements. RTFCT meets them structurally with purpose-built enforcement layers.
          </p>
        </div>
      </section>

      <section className="border-y border-prague-slate/30 px-8 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 font-montserrat text-sm font-light uppercase tracking-[0.18em] text-prague-gold">
            INTELLIGENCE LIBRARY
          </p>
          <h2 className="font-montserrat text-4xl font-light leading-tight text-white lg:text-5xl">
            Evidence, analysis, and architecture for each sector.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "WHITE PAPERS",
                detail: "Jurisdictional analysis and enforcement timelines.",
                href: "/resources#white-papers",
              },
              {
                label: "SECTOR BRIEFS",
                detail: "Operational exposure mapped by regulated sector.",
                href: "/resources#sector-briefs",
              },
              {
                label: "ARCHITECTURE DEEP-DIVES",
                detail: "Gateway, VLT, and sovereign node specifications.",
                href: "/resources#architecture-deep-dives",
              },
              {
                label: "CASE STUDIES",
                detail: "Institutional deployment patterns and outcomes.",
                href: "/resources#case-studies",
              },
            ].map((resource) => (
              <Link
                key={resource.label}
                href={resource.href}
                className="border border-prague-slate/40 p-6 transition-colors hover:border-prague-gold"
              >
                <p className="font-montserrat text-xs font-light uppercase tracking-[0.15em] text-prague-gold">
                  {resource.label}
                </p>
                <p className="mt-4 font-montserrat text-sm font-light leading-relaxed text-prague-bone/60">
                  {resource.detail}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VERTICAL CARDS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {verticals.map((v) => (
              <div key={v.name} className="border border-prague-slate/30 p-8 flex flex-col">
                <h3 className="font-montserrat text-2xl font-light mb-3">{v.name}</h3>

                <span className="inline-block self-start mb-6 px-3 py-1 font-montserrat text-[10px] tracking-wider uppercase border border-prague-gold text-prague-gold">
                  {v.tier}
                </span>

                <p className="text-sm text-prague-bone/60 mb-6 flex-grow">
                  {v.description}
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

                <Link
                  href="/resources#sector-briefs"
                  className="inline-flex items-center justify-center px-6 py-3 border border-prague-gold text-prague-gold hover:bg-prague-gold/5 transition-colors duration-300 font-montserrat text-sm tracking-wider uppercase"
                >
                  READ SECTOR BRIEF →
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
            Whether municipal, state, financial, healthcare, or legal, RTFCT Interceptor provides structural coverage for industries where failure has consequences.
          </p>
          <Link
            href="/resources"
            className="inline-block border border-prague-gold bg-transparent px-10 py-4 text-prague-gold hover:bg-prague-gold/5 transition-colors duration-300 font-montserrat text-sm tracking-[0.15em] uppercase font-light"
          >
            OPEN INTELLIGENCE LIBRARY →
          </Link>
        </div>
      </section>
    </main>
  )
}
