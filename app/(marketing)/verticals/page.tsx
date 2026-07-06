"use client"

import Link from "next/link"

const verticals = [
  {
    name: "Municipal Government",
    description: "AI-powered constituent services, permitting, and public safety systems require transparent, auditable governance. RTFCT provides FOIA-ready artifact generation and public records compliance for municipal AI deployments.",
    tier: "Community S",
    regulations: ["State public records laws", "Local AI ordinances", "EO 14110", "NIST AI RMF"],
  },
  {
    name: "State Agency",
    description: "State-level AI deployments face multi-framework compliance obligations from procurement standards to ADMT laws. RTFCT automates jurisdiction-specific enforcement across Colorado SB 26-189, California CCPA, and Texas TRAIGA.",
    tier: "Community M",
    regulations: ["Colorado SB 26-189", "California CCPA ADM", "Texas TRAIGA", "StateRAMP"],
  },
  {
    name: "Financial Services",
    description: "SEC, FINRA, and DORA requirements demand real-time supervision of AI-driven trading, advisory, and communication tools. RTFCT provides structural enforcement with market abuse detection and 1,095-day immutable record retention.",
    tier: "Dedicated",
    regulations: ["SEC Investment Advisers Act", "FINRA Rule 4511", "DORA (EU)", "MiFID II"],
  },
  {
    name: "Healthcare",
    description: "HIPAA compliance for AI systems requires PHI detection, redaction, and access logging at inference time. RTFCT structurally enforces privacy rules before AI responses are delivered, with breach notification automation.",
    tier: "Forensic",
    regulations: ["HIPAA Security Rule", "HIPAA Privacy Rule", "Colorado SB 26-189", "HITECH Act"],
  },
  {
    name: "Legal / Forensics",
    description: "Attorney-client privilege, conflict detection, and court-ready evidentiary packages demand the highest standard of AI governance. RTFCT provides client matter isolation with sub-vault architecture and legal hold automation.",
    tier: "Sovereign Vault",
    regulations: ["ABA Model Rules", "State Bar regulations", "eDiscovery standards", "FRE 901/902"],
  },
]

export default function VerticalsPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      {/* HERO */}
      <section className="min-h-[70vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-6">
            VERTICALS
          </p>
          <h1 className="font-montserrat text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            Vertical Solutions
          </h1>
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 max-w-3xl mx-auto">
            Each industry carries specific evidentiary and compliance requirements. RTFCT meets them structurally with purpose-built enforcement layers.
          </p>
        </div>
      </section>

      {/* VERTICAL CARDS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {verticals.map((v) => (
              <div key={v.name} className="border border-prague-slate/30 p-8 flex flex-col">
                <h3 className="font-montserrat text-2xl font-normal mb-3">{v.name}</h3>

                <span className="inline-block self-start mb-6 px-3 py-1 font-montserrat text-[10px] tracking-wider uppercase border border-prague-gold text-prague-gold">
                  {v.tier}
                </span>

                <p className="text-sm text-prague-bone/60 mb-6 flex-grow">
                  {v.description}
                </p>

                <div className="mb-6">
                  <p className="font-montserrat text-[10px] tracking-wider uppercase text-prague-slate mb-2">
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
                  href="/pricing"
                  className="inline-flex items-center justify-center px-6 py-3 border border-prague-gold text-prague-gold hover:bg-prague-gold/5 transition-colors duration-300 font-montserrat text-sm tracking-wider uppercase"
                >
                  VIEW PRICING →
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
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
            FIND YOUR VERTICAL
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            Your Industry. Your Compliance. Structurally Covered.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Whether municipal, state, financial, healthcare, or legal, RTFCT Interceptor provides structural compliance for industries where failure has consequences.
          </p>
          <Link
            href="/pricing"
            className="inline-block px-10 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-medium"
          >
            BEGIN ONBOARDING →
          </Link>
        </div>
      </section>
    </main>
  )
}
