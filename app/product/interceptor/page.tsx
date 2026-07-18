import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Interceptor — Product — RTFCT",
  description: "The Interceptor: a real-time gateway enforcing inference-time AI policy before a response is ever returned.",
}

export default function ProductInterceptorPage() {
  return (
    <SubPage
      kicker="Product"
      title="Interceptor"
      intro="The Interceptor is the real-time gateway. It applies policy at inference time — before a model response reaches the user — and logs the decision."
      sections={[{"heading":"Inference-Time Enforcement","body":"Policy is evaluated on the request/response path, not after the fact. Non-compliant inferences are blocked or transformed in-line."},{"heading":"Zero-Latency Capture","body":"Edge-based capture records every interaction with negligible overhead, feeding the VLT evidence ledger."},{"heading":"Policy Matrix","body":"Versioned enforcement rulesets (e.g. rtfct-policy-wave-N) decide, per request, what is permitted for the active jurisdictions."},{"heading":"Fail-Safe Design","body":"Deterministic behavior under degraded conditions — the enforcement decision and its evidence are never silently skipped."}]}
    />
  )
}
