import type { Metadata } from 'next'
import ProductPage from '@/components/ProductPage'

export const metadata: Metadata = {
  title: "rtfct — Machine-Readable Artifact — RTFCT",
  description: "Every AI interaction leaves a mark. rtfct captures the complete state in a format that proves its own integrity.",
}

export default function ProductRtfctPage() {
  return (
    <ProductPage
      subtitle="Machine-Readable Artifact"
      body="Every AI interaction leaves a mark. rtfct captures the complete state - input, output, model version, policy evaluation, timestamp, and cryptographic hash - in a format that proves its own integrity. It cannot be altered without invalidating the chain. It is the native language of AI accountability. When you need to present this to a court or regulator, it exports as The Attestation - the court-ready presentation layer."
      ctas={[
        { kind: "link", label: "Commit", href: "/plans", primary: true },
        { kind: "link", label: "See Plans", href: "/plans" },
      ]}
    />
  )
}
