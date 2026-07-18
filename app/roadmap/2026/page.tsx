import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "2026 — Roadmap — RTFCT",
  description: "The RTFCT 2026 roadmap: interceptor hardening, VLT general availability, and jurisdiction coverage expansion.",
}

export default function Roadmap2026Page() {
  return (
    <SubPage
      kicker="Roadmap"
      title="2026"
      intro="The year structural compliance becomes infrastructure. Interceptor hardening, VLT general availability, and expanded jurisdiction coverage."
      sections={[{"heading":"H1 — Interceptor Hardening","body":"Fail-safe enforcement, latency budget guarantees, and the first published policy waves for EU and Colorado."},{"heading":"H1 — VLT GA","body":"Verified Ledger Technology reaches general availability with discovery-ready export and signed artifact verification."},{"heading":"H2 — Coverage Expansion","body":"California, Illinois, Texas, and Utah policy packs; EU high-risk readiness ahead of the December 2027 anchor."},{"heading":"H2 — Vanguard Portal","body":"Self-serve vault and policy management for the Vanguard Cohort, ahead of broader onboarding."}]}
    />
  )
}
