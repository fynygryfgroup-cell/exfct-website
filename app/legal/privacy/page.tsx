import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { PrivacyPolicySections } from "@/components/legal/documents/privacy-policy-sections"

export const metadata: Metadata = {
  title: "Privacy Policy — EXFCT",
  description: "Privacy Policy for CIVITAS GROUP LLC (doing business as EXFCT).",
}

export default function LegalPrivacyPage(): JSX.Element {
  return (
    <LegalArticle eyebrow="Legal" title="Privacy Policy" lastUpdated="December 4, 2026">
      <PrivacyPolicySections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
