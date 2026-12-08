import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { SecurityTrustSections } from "@/components/legal/documents/security-trust-sections"

export const metadata: Metadata = {
  title: "Security & Trust — EXFCT",
  description: "Cryptographic integrity and operational security safeguards for CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function TrustSecurityPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Governance"
      title="Security & Trust"
      lastUpdated="December 8, 2026"
      tagline="Cryptographic Integrity & Operational Security · Last updated December 8, 2026"
    >
      <SecurityTrustSections primitives={createLegalPrimitives("December 8, 2026")} />
    </LegalArticle>
  )
}
