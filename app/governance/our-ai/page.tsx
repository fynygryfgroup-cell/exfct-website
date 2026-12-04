import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { AiGovernanceSections } from "@/components/legal/documents/ai-governance-sections"

export const metadata: Metadata = {
  title: "How We Govern Our AI — EXFCT",
  description: "Internal deployment and zero-training AI governance at CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function GovernanceOurAiPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Governance"
      title="How We Govern Our AI"
      lastUpdated="December 4, 2026"
      tagline="Internal Deployment & Zero-Training Governance · Last updated December 4, 2026"
    >
      <AiGovernanceSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
