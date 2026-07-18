import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "RTFCT — Product — RTFCT",
  description: "The RTFCT evidence substrate: real-time inference enforcement plus immutable evidentiary logging for AI governance.",
}

export default function ProductRtfctPage() {
  return (
    <SubPage
      kicker="Product"
      title="RTFCT"
      intro="The structural layer for AI coverage. RTFCT enforces policy at inference time and records court-ready evidence of every interaction."
      sections={[{"heading":"Structural Compliance","body":"Controls executed at inference time — not \"reasonable effort\" on paper. Enforcement is technical, versioned, and provable."},{"heading":"Evidence Substrate","body":"Every interaction produces a SHA3-256-signed record, retained for the 1,095-day floor that survives EU, federal, and state discovery."},{"heading":"Sovereign Vault","body":"Isolated, single-tenant infrastructure for premium licensees, with sub-vault provisioning under a parent vault."},{"heading":"Policy Waves","body":"Versioned enforcement rulesets map each regulation to concrete controls, updated as the regulatory patchwork shifts."}]}
    />
  )
}
