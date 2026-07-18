import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { PrivacyPolicySections } from "@/components/legal/documents/privacy-policy-sections"

export const metadata: Metadata = {
  title: "Privacy Policy — RTFCT",
  description: "Privacy Policy for CIVITAS LLC (doing business as RTFCT).",
}

export default function LegalPrivacyPage(): JSX.Element {
  return (
    <LegalArticle>
      <PrivacyPolicySections primitives={createLegalPrimitives("May 15, 2026")} />
    </LegalArticle>
  )
}
