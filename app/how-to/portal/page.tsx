import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Portal — How To — RTFCT",
  description: "Using the RTFCT sovereign portal to manage vaults, policy waves, and evidentiary exports.",
}

export default function HowToPortalPage() {
  return (
    <SubPage
      kicker="How To"
      title="Portal"
      intro="The sovereign portal is the control plane for licensed operators — vaults, policy waves, and evidentiary exports in one place."
      sections={[{"heading":"Vault Management","body":"Provision and administer parent and sub-vaults, with capability-based operator roles and trust tiers."},{"heading":"Policy Waves","body":"Review, version, and deploy enforcement rulesets; see exactly which jurisdictions each wave satisfies."},{"heading":"Evidence & Export","body":"Search the VLT ledger, verify signatures, and produce discovery-ready exports mapped to a jurisdiction."},{"heading":"Access","body":"Portal access is provisioned via onboarding. Sign in from the LOGIN panel once your credentials are issued."}]}
    />
  )
}
