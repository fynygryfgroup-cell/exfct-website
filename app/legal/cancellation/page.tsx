import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { CancellationPolicySections } from "@/components/legal/documents/cancellation-policy-sections"

export const metadata: Metadata = {
  title: "Cancellation Policy — EXFCT",
  description: "Cancellation, renewal, and post-termination data policy for CIVITAS GROUP LLC (doing business as EXFCT).",
}

export default function LegalCancellationPage(): JSX.Element {
  return (
    <LegalArticle eyebrow="Legal" title="Cancellation Policy" lastUpdated="December 4, 2026">
      <CancellationPolicySections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
