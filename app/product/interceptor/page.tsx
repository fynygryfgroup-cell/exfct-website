import type { Metadata } from 'next'
import ProductPage from '@/components/ProductPage'

export const metadata: Metadata = {
  title: "Interceptor — Inference-Time Enforcement — RTFCT",
  description: "Interceptor evaluates every AI interaction at inference time. Block, quarantine, or flag. Zero latency. Pre-order now.",
}

export default function ProductInterceptorPage() {
  return (
    <ProductPage
      subtitle="Inference-Time Enforcement"
      statusLabel="Pre-order"
      body="Policy is not documentation. Policy is architecture. Interceptor evaluates every AI interaction at inference time. Bring Your Own Policy (BYOP) or use the Civitas Heart ethical kernel. Block, quarantine, or flag. Risk-scored. Automated. Invisible to the end user. Zero latency. No proxy routing."
      ctas={[
        { kind: "preorder", label: "Pre-order", code: "interceptor_preorder_forensic" },
        { kind: "link", label: "See Plans", href: "/plans" },
      ]}
    />
  )
}
