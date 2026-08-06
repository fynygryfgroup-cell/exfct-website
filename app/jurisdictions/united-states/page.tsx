import type { Metadata } from 'next'
import PricingCta from '@/components/marketing/PricingCta'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "United States — Jurisdictions — RTFCT",
  description: "US federal and state AI regulation: EO 14409, Colorado SB 24-205, California SB 942, and the compounding state patchwork.",
}

export default function JurisdictionsUnitedStatesPage() {
  return (
    <SubPage
      kicker="Jurisdictions"
      title="United States"
      intro="No federal preemption. A widening lattice of state statutes with incompatible definitions, staggered effective dates, and uncapped per-violation exposure."
      sections={[{"heading":"Federal — EO 14409","body":"The June 2, 2026 \"voluntary\" 30-day review places model documentation into the permanent federal record. Absence of history reads as evidence of negligence."},{"heading":"Colorado SB 24-205","body":"The first comprehensive US state AI law. $20,000 per violation, uncapped — a single high-risk decision can eclipse a full year of structural coverage."},{"heading":"California SB 942 / AB 2013","body":"Phased transparency and training-data disclosure obligations through 2026, with escalating per-day civil penalties for non-compliance."},{"heading":"The State Patchwork","body":"Illinois, Texas, Utah and others define an \"AI system\", a \"consequential decision\", and a \"deployer\" differently. There is no federal layer to reconcile them."}]}
    >
      <PricingCta
        heading="Cover this jurisdiction, and every other one, from day one."
        label="See Compliance Plans"
        secondary={{ label: 'All Jurisdictions', href: '/jurisdictions' }}
      />
    </SubPage>
  )
}
