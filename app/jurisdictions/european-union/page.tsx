import type { Metadata } from 'next'
import Link from 'next/link'
import PricingCta from '@/components/marketing/PricingCta'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "European Union — Jurisdictions — RTFCT",
  description: "The EU AI Act: risk tiers, high-risk enforcement timelines, and revenue-based penalties up to €35M or 7% of global turnover.",
}

export default function JurisdictionsEuropeanUnionPage() {
  return (
    <SubPage
      kicker="Jurisdictions"
      title="European Union"
      intro="The most far-reaching AI regime in force. Revenue-based penalties apply to any operator whose systems touch EU residents, wherever the operator sits."
      callout={
        <div className="border p-6" style={{ borderColor: 'rgba(255,255,255,0.15)', backgroundColor: '#0A0A1A' }}>
          <h2 className="text-2xl font-light uppercase mb-2" style={{ color: '#CC5500' }}>
            EU AI Act Article 50 Enforcement Begins August 2, 2026
          </h2>
          <p className="text-sm font-normal text-white/70 leading-relaxed">
            Interceptor Core + EU Policy Packs = Full compliance for transparency and disclosure
            obligations.
          </p>
        </div>
      }
      sections={[
        { heading: 'Risk Tiers', body: 'Prohibited, high-risk, limited, and minimal. Tier-1 prohibitions are already in force; high-risk obligations phase in toward December 2027.' },
        { heading: 'Penalties', body: 'Up to €35M or 7% of global annual turnover, whichever is higher — assessed per infringement and indifferent to where the operator is domiciled.' },
        { heading: 'Extraterritorial Reach', body: 'Placing an AI system on the EU market, or affecting EU residents, is sufficient to trigger the Act regardless of establishment.' },
        { heading: 'How RTFCT Aligns', body: 'A single inference-time interceptor plus the 1,095-day evidence ledger satisfies the strictest common denominator across every tier.' },
        {
          heading: 'Interceptor EU Coverage',
          body: (
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="text-white">Article 50:</span> Transparency/disclosure (Interceptor
                logs + attestations).
              </li>
              <li>
                <span className="text-white">Annex III:</span> High-risk systems (pre-configured
                policy packs).
              </li>
              <li>
                <span className="text-white">GDPR Alignment:</span> Data governance (retention,
                access controls).
              </li>
            </ul>
          ),
        },
      ]}
    >
      <section className="px-8 lg:px-20 pb-24 max-w-5xl">
        <Link href="/product/interceptor#eu" className="prague-btn">
          <span className="a-btn-line" />
          See Interceptor EU Coverage &rarr;
        </Link>
      </section>
      <PricingCta
        heading="Cover this jurisdiction, and every other one, from day one."
        label="See Compliance Plans"
        secondary={{ label: 'All Jurisdictions', href: '/jurisdictions' }}
      />
    </SubPage>
  )
}
