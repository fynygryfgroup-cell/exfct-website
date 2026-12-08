import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { MasterServicesAgreementSections } from "@/components/legal/documents/master-services-agreement-sections"

export const metadata: Metadata = {
  title: "Master Services Agreement — EXFCT",
  description: "EXFCT Master Services Agreement (Version 3.0) for CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function LegalMsaPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Agreements"
      title="Master Services Agreement"
      lastUpdated="December 4, 2026"
      tagline="Version 3.0 · Last updated December 4, 2026"
      referenceOnly
    >
      <MasterServicesAgreementSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
