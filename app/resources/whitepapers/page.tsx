import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Whitepapers — Resources — RTFCT",
  description: "RTFCT whitepapers on structural AI compliance, the evidence substrate, and jurisdiction-aware enforcement.",
}

export default function ResourcesWhitepapersPage() {
  return (
    <SubPage
      kicker="Resources"
      title="Whitepapers"
      intro="Long-form technical and regulatory analysis on structural compliance, the evidence substrate, and jurisdiction-aware enforcement."
      sections={[{"heading":"The Structural Layer","body":"Why policy documents are not controls, and how inference-time enforcement changes the compliance posture of AI systems."},{"heading":"The 1,095-Day Anchor","body":"The evidentiary case for a fixed retention floor and what it means in EU, federal, and state discovery."},{"heading":"Jurisdiction-Aware Policy","body":"A model for mapping overlapping regimes onto a single set of versioned enforcement rules."},{"heading":"Request Access","body":"Whitepaper access is provisioned to the Vanguard Cohort. Apply for access to receive the full library."}]}
    />
  )
}
