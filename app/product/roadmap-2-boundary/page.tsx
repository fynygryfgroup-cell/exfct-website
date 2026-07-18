import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Roadmap 2 — Boundary — Product — RTFCT",
  description: "Boundary: the second product horizon extending RTFCT enforcement to the edges of the enterprise AI perimeter.",
}

export default function ProductRoadmap2BoundaryPage() {
  return (
    <SubPage
      kicker="Product"
      title="Roadmap 2 — Boundary"
      intro="Boundary extends structural enforcement to the perimeter — every ingress and egress point where AI touches the enterprise."
      sections={[{"heading":"Perimeter Enforcement","body":"Policy applied at the boundary of the enterprise AI estate, unifying gateways, agents, and third-party model calls."},{"heading":"Egress Controls","body":"Structural controls on what leaves the perimeter — data classification, redaction, and jurisdiction-aware routing."},{"heading":"Unified Evidence","body":"Boundary events flow into the same VLT ledger, giving one evidentiary spine across the whole estate."},{"heading":"Status","body":"Roadmap horizon 2. Design partners in the Vanguard Cohort shape scope ahead of general availability."}]}
    />
  )
}
