import type { Metadata } from 'next'
import PricingCta from '@/components/marketing/PricingCta'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "United Kingdom — Jurisdictions — RTFCT",
  description: "The UK principles-based, regulator-led approach to AI governance and how structural evidence maps onto it.",
}

export default function JurisdictionsUnitedKingdomPage() {
  return (
    <SubPage
      kicker="Jurisdictions"
      title="United Kingdom"
      intro="A principles-based, regulator-led model. No single AI statute — instead sector regulators apply cross-cutting principles with real enforcement teeth."
      sections={[{"heading":"Principles-Based Regime","body":"Safety, transparency, fairness, accountability, and contestability are applied by existing regulators (ICO, FCA, CMA, Ofcom) within their remits."},{"heading":"Regulator-Led Enforcement","body":"Expect guidance-first supervision that hardens into enforcement. Demonstrable controls, not policy documents, are what withstand scrutiny."},{"heading":"Data Protection Overlap","body":"UK GDPR and the DPA 2018 govern automated decision-making and profiling; evidentiary logging is the practical route to accountability."},{"heading":"How RTFCT Aligns","body":"Court-ready, cryptographically-signed records evidence each principle in operation — contestability and accountability by construction."}]}
    >
      <PricingCta
        heading="Cover this jurisdiction, and every other one, from day one."
        label="See Compliance Plans"
        secondary={{ label: 'All Jurisdictions', href: '/jurisdictions' }}
      />
    </SubPage>
  )
}
