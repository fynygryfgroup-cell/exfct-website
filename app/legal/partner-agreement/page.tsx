import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Partner Agreement — RTFCT White-Label",
  description: "Full partner terms for RTFCT White-Label cooperative distribution.",
}

const GOLD = "#C9A227"

const SECTIONS: { heading: string; body: string }[] = [
  {
    heading: "1. Cooperative Distribution",
    body: "The White-Label program authorizes the Partner to resell RTFCT to the Partner's clients under the Partner's brand. Every client-facing interface — Portal, reports, and dashboards — carries the Partner's logo, color palette, and domain. RTFCT operates the backend process: interception, rtfct generation, vault filing, and attestation export.",
  },
  {
    heading: "2. Cryptographic Perimeter",
    body: "The Machine-Readable Artifact never leaves the RTFCT cryptographic perimeter. The Partner's clients see the Partner's brand; RTFCT operates the process. This is cooperative distribution, not infrastructure licensing and not an air-gapped deployment.",
  },
  {
    heading: "3. Co-Brand Lock",
    body: "\"Powered by RTFCT\" appears in the footer of every White-Label surface as the co-brand lock. The co-brand lock may not be removed, obscured, or altered.",
  },
  {
    heading: "4. Invoicing",
    body: "The Partner invoices the Partner's clients. RTFCT invoices the Partner. Wholesale pricing, volume commitments, and settlement terms are confirmed during partner onboarding.",
  },
  {
    heading: "5. Term and Termination",
    body: "This Agreement continues until terminated in accordance with its terms. Upon termination, the Partner's provisioning rights end, and the treatment of records already filed to the Vault is governed by the applicable retention floor and the client's data portability rights.",
  },
  {
    heading: "6. Trademarks",
    body: "RTFCT is a trademark of Civitas LLC. Nothing in this Agreement transfers ownership of either party's marks. Each party grants the other a limited license to use its marks solely as required to operate the White-Label program.",
  },
]

export default function PartnerAgreementPage() {
  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white">
      <article className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-20">
        <h1 className="rtfct-display uppercase text-[clamp(2rem,4.5vw,3rem)] leading-tight mb-3" style={{ color: GOLD }}>
          Partner Agreement
        </h1>
        <p className="text-[11px] uppercase tracking-[0.12em] text-[#F0F0F0]/50 mb-10">
          White-Label distribution · Civitas LLC
        </p>
        <div className="space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.heading}>
              <h2 className="text-lg uppercase tracking-wide mb-3" style={{ color: GOLD }}>
                {s.heading}
              </h2>
              <p className="leading-relaxed text-[#F0F0F0]/85 text-[0.9375rem]">{s.body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
