import type { Metadata } from 'next'
import PricingCta from '@/components/marketing/PricingCta'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Global Patchwork — Jurisdictions — RTFCT",
  description: "Fifty-plus overlapping AI regimes with no preemption. Why policy documents cannot keep pace and structure can.",
}

export default function JurisdictionsGlobalPatchworkPage() {
  return (
    <SubPage
      kicker="Jurisdictions"
      title="Global Patchwork"
      intro="EU AI Act. US federal rules. Fifty state laws. Plus the UK, Canada, and APAC. No two are the same, and none of them wait."
      sections={[{"heading":"No Preemption","body":"Every jurisdiction adds a new definition, a new anchor date, and a new penalty schedule. Reconciliation on paper is a losing race."},{"heading":"Compounding Exposure","body":"Overlapping regimes stack liability. One AI interaction can implicate several regulators simultaneously, each with its own remedy."},{"heading":"One Structural Anchor","body":"RTFCT enforces controls at inference time, satisfying the strictest common denominator across every regime with a single layer."},{"heading":"Configuration, Not Re-Architecture","body":"Versioned policy waves map each new law to concrete enforcement rules — so a new statute is a config change, not a rebuild."}]}
    >
      <PricingCta
        heading="Cover this jurisdiction, and every other one, from day one."
        label="See Compliance Plans"
        secondary={{ label: 'All Jurisdictions', href: '/jurisdictions' }}
      />
    </SubPage>
  )
}
