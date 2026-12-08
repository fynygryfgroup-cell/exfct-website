import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { SlaSections } from "@/components/legal/documents/sla-sections"

export const metadata: Metadata = {
  title: "Service Levels (SLA) — EXFCT",
  description: "Availability, support, and service credit commitments for CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function LegalSlaPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Agreements"
      title="Service Levels (SLA)"
      lastUpdated="December 4, 2026"
      tagline="Availability, Support & Service Credit Commitments · Last updated December 4, 2026"
      referenceOnly
    >
      <SlaSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
