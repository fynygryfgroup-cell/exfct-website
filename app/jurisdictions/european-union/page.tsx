import type { Metadata } from 'next'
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
      sections={[{"heading":"Risk Tiers","body":"Prohibited, high-risk, limited, and minimal. Tier-1 prohibitions are already in force; high-risk obligations phase in toward December 2027."},{"heading":"Penalties","body":"Up to €35M or 7% of global annual turnover, whichever is higher — assessed per infringement and indifferent to where the operator is domiciled."},{"heading":"Extraterritorial Reach","body":"Placing an AI system on the EU market, or affecting EU residents, is sufficient to trigger the Act regardless of establishment."},{"heading":"How RTFCT Aligns","body":"A single inference-time interceptor plus the 1,095-day evidence ledger satisfies the strictest common denominator across every tier."}]}
    />
  )
}
