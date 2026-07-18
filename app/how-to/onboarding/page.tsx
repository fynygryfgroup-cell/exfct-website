import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Onboarding — How To — RTFCT",
  description: "How to onboard onto RTFCT: provisioning, first policy wave, interceptor integration, and evidence verification.",
}

export default function HowToOnboardingPage() {
  return (
    <SubPage
      kicker="How To"
      title="Onboarding"
      intro="From first contact to enforced production. The path to provisioning your vault, first policy wave, and live evidence capture."
      sections={[{"heading":"1. Provisioning","body":"Your isolated single-tenant vault (and any sub-vaults) is provisioned, with capability-based access for your operators."},{"heading":"2. First Policy Wave","body":"We map your applicable jurisdictions to a versioned enforcement ruleset and deploy it to the Interceptor."},{"heading":"3. Integration","body":"Route inference traffic through the Interceptor. Zero-latency capture begins feeding the VLT ledger."},{"heading":"4. Verification","body":"Confirm signed evidence in the ledger and validate discovery-ready export before go-live."}]}
    />
  )
}
