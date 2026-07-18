import type { Metadata } from 'next'
import ProductPage from '@/components/ProductPage'

export const metadata: Metadata = {
  title: "White-Label — Partner Distribution — RTFCT",
  description: "Cooperative distribution. You sell RTFCT to your clients under your brand. We manage the backend process.",
}

export default function ProductWhiteLabelPage() {
  return (
    <ProductPage
      subtitle="Partner Distribution"
      body='White-Label is not infrastructure outsourcing. It is cooperative distribution. You sell RTFCT to your clients under your brand. Every interface - Portal, reports, client dashboards - carries your logo, your color palette, your domain. We manage the backend process: the interception, the rtfct generation, the vault filing, the attestation export. The Machine-Readable Artifact never leaves our cryptographic perimeter. Your clients see your brand. We see the process. "Powered by RTFCT" appears in the footer as the co-brand lock. You invoice your clients. We invoice you. Everybody wins.'
      ctas={[
        { kind: "link", label: "Become a Partner", href: "/white-label", primary: true },
        { kind: "link", label: "View Partner Terms", href: "/legal/partner-agreement" },
      ]}
    />
  )
}
