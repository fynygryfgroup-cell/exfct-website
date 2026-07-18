import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "2027 — Roadmap — RTFCT",
  description: "The RTFCT 2027 roadmap: Boundary perimeter enforcement, white-label GA, and EU high-risk enforcement readiness.",
}

export default function Roadmap2027Page() {
  return (
    <SubPage
      kicker="Roadmap"
      title="2027"
      intro="The year the perimeter closes. Boundary enforcement, white-label general availability, and EU high-risk enforcement readiness."
      sections={[{"heading":"H1 — Boundary","body":"Perimeter enforcement across gateways, agents, and third-party model calls, unified into the VLT ledger."},{"heading":"H1 — White-Label GA","body":"Partner-ready delivery of the full substrate under third-party brands, with multi-tenant sub-vaults."},{"heading":"H2 — EU High-Risk Readiness","body":"Ahead of the December 2027 high-risk enforcement date, full policy coverage for high-risk obligations."},{"heading":"H2 — Civitas Heart Preview","body":"Early design-partner preview of the sovereign governance core coordinating the ecosystem."}]}
    />
  )
}
