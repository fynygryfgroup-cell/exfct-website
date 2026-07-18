import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Roadmap 3 — Civitas Heart — Product — RTFCT",
  description: "Civitas Heart: the third product horizon — the sovereign governance core coordinating enforcement across the ecosystem.",
}

export default function ProductRoadmap3CivitasHeartPage() {
  return (
    <SubPage
      kicker="Product"
      title="Roadmap 3 — Civitas Heart"
      intro="Civitas Heart is the sovereign governance core — coordinating policy, evidence, and identity across the entire ecosystem."
      sections={[{"heading":"Governance Core","body":"A central, sovereign coordination layer for policy distribution and evidentiary reconciliation across every deployment."},{"heading":"Cross-Entity Trust","body":"Capability-based authorization and trust tiers let entities share evidence without surrendering data ownership."},{"heading":"Ecosystem Coordination","body":"Heart ties RTFCT, VLT, Interceptor, and Boundary into one governed whole under sovereign control."},{"heading":"Status","body":"Roadmap horizon 3. Long-range architecture; specifics evolve with regulatory and ecosystem signals."}]}
    />
  )
}
