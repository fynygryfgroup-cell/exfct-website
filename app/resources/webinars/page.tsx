import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Webinars — Resources — RTFCT",
  description: "Live and on-demand RTFCT sessions on AI governance, enforcement readiness, and structural compliance.",
}

export default function ResourcesWebinarsPage() {
  return (
    <SubPage
      kicker="Resources"
      title="Webinars"
      intro="Live and on-demand sessions on AI governance, enforcement readiness, and the practice of structural compliance."
      sections={[{"heading":"Enforcement Readiness","body":"Preparing for the EU December 2027 anchor and the US state patchwork — what to have in place, and when."},{"heading":"Architecture Deep-Dives","body":"Walkthroughs of the interceptor path, the VLT ledger, and jurisdiction-aware policy waves."},{"heading":"Q&A with the Team","body":"Direct sessions for GCs, CISOs, and engineering leaders evaluating structural compliance."},{"heading":"Register","body":"Webinar registration is provisioned to the Vanguard Cohort. Apply for access or reach us via contact."}]}
    />
  )
}
