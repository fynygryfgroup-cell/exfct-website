import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { CancellationPolicySections } from "@/components/legal/documents/cancellation-policy-sections"

export const metadata: Metadata = {
  title: "Return & Cancellation Policy — RTFCT",
  description: "Return and cancellation policy for CIVITAS GROUP LLC (doing business as RTFCT).",
}

export default function CancellationPage(): JSX.Element {
  return (
    <LegalArticle title="Cancellation Policy" lastUpdated="May 15, 2026">
      <CancellationPolicySections primitives={createLegalPrimitives("May 15, 2026")} />
    </LegalArticle>
  )
}
