import type { Metadata } from 'next'
import ProductPage from '@/components/ProductPage'

export const metadata: Metadata = {
  title: "VLT — The Vault — RTFCT",
  description: "VLT is hash-chained, time-locked, and geographically distributed immutable storage for AI evidence.",
}

export default function ProductVltPage() {
  return (
    <ProductPage
      subtitle="The Vault"
      body="Records are only as good as the vault that holds them. VLT is hash-chained, time-locked, and geographically distributed. Every rtfct is linked to the previous. Every retention period is jurisdiction-aware. 1,095 days is the floor, not the ceiling. Self-signed attestations are generated automatically. Court-ready exports are one click away."
      ctas={[
        { kind: "link", label: "Commit", href: "/plans", primary: true },
        { kind: "link", label: "See Plans", href: "/plans" },
      ]}
    />
  )
}
