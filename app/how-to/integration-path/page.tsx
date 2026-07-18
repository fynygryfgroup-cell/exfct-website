import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Integration Path — How To — RTFCT",
  description: "Technical integration paths for RTFCT: gateway routing, sidecar capture, and SDK-based inference enforcement.",
}

export default function HowToIntegrationPathPage() {
  return (
    <SubPage
      kicker="How To"
      title="Integration Path"
      intro="Choose the integration that fits your stack. Gateway routing, edge sidecar capture, or SDK-based enforcement — all feed one ledger."
      sections={[{"heading":"Gateway Routing","body":"Point inference traffic at the Interceptor gateway. The lowest-code path to inference-time enforcement."},{"heading":"Sidecar Capture","body":"Edge-based SDK for zero-latency interaction logging alongside your existing model serving."},{"heading":"Native SDK","body":"Embed enforcement decisions directly in your application for the tightest control and lowest overhead."},{"heading":"Evidence Verification","body":"Whichever path you choose, every interaction lands in the VLT ledger as a signed, court-ready record."}]}
    />
  )
}
