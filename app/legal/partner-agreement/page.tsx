import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { PartnerAgreementSections } from "@/components/legal/documents/partner-agreement-sections"

export const metadata: Metadata = {
  title: "Channel & Reseller Partner Agreement — EXFCT",
  description: "Referral & Co-Sell and Authorized Reseller terms for CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function PartnerAgreementPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Agreements"
      title="Partner Agreement"
      lastUpdated="December 8, 2026"
      tagline="Referral & Co-Sell · Authorized Resellers · CIVITAS GROUP LLC d/b/a EXFCT · Last updated December 8, 2026"
      referenceOnly
    >
      <PartnerAgreementSections primitives={createLegalPrimitives("December 8, 2026")} />
    </LegalArticle>
  )
}
