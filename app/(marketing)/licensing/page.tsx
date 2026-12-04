import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { LicensingSections } from "@/components/legal/documents/licensing-sections"

export const metadata: Metadata = {
  title: "White-Label Licensing — EXFCT",
  description: "Provision, govern, and audit client vaults under your firm's sovereign license with EXFCT.",
}

export default function LicensingPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Lift As We Climb"
      title="White-Label Licensing"
      lastUpdated="December 4, 2026"
      tagline="Provision, govern, and audit client vaults under your firm's sovereign license · Last updated December 4, 2026"
    >
      <LicensingSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
