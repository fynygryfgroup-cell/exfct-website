import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { TermsOfServiceSections } from "@/components/legal/documents/terms-of-service-sections"

export const metadata: Metadata = {
  title: "Terms of Service — EXFCT",
  description: "Terms of Service for CIVITAS GROUP LLC (doing business as EXFCT).",
}

export default function LegalTermsPage(): JSX.Element {
  return (
    <LegalArticle eyebrow="Legal" title="Terms of Service" lastUpdated="December 4, 2026">
      <TermsOfServiceSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
