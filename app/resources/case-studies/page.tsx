import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Case Studies — Resources — RTFCT",
  description: "How institutional legal, compliance, and CISO teams deploy RTFCT to convert AI risk into structural coverage.",
}

export default function ResourcesCaseStudiesPage() {
  return (
    <SubPage
      kicker="Resources"
      title="Case Studies"
      intro="How institutional legal, compliance, and CISO teams convert AI risk into structural coverage with RTFCT."
      sections={[{"heading":"Financial Services","body":"A regulated lender evidences fair-lending controls at inference time across multiple US state regimes."},{"heading":"Healthcare","body":"A provider network demonstrates contestability and accountability for automated clinical support decisions."},{"heading":"Global Enterprise","body":"A multinational unifies EU AI Act and US state obligations under a single interceptor and evidence ledger."},{"heading":"Read the Case Studies","body":"Full case studies across healthcare, finance, and legal are published here — no email gate."}]}
    />
  )
}
