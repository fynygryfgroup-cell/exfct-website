import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { PartnerAgreementSections } from "@/components/legal/documents/partner-agreement-sections"

export const metadata: Metadata = {
  title: "Partner Agreement — EXFCT White-Label",
  description: "White-label distribution terms for CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function PartnerAgreementPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Agreements"
      title="Partner Agreement"
      lastUpdated="December 4, 2026"
      tagline="White-Label Distribution · CIVITAS GROUP LLC d/b/a EXFCT · Last updated December 4, 2026"
    >
      <PartnerAgreementSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
