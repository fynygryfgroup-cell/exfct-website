import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { DpaSections } from "@/components/legal/documents/dpa-sections"

export const metadata: Metadata = {
  title: "Data Processing Addendum (DPA) — EXFCT",
  description: "GDPR Article 28, UK IDTA, and U.S. State Privacy Data Processing Addendum for CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function LegalDpaPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Agreements"
      title="Data Processing Addendum (DPA)"
      lastUpdated="December 4, 2026"
      tagline="GDPR Article 28 · UK IDTA · U.S. State Privacy · Last updated December 4, 2026"
    >
      <DpaSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
