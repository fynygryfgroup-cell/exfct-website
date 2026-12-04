import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { SubprocessorsSections } from "@/components/legal/documents/subprocessors-sections"

export const metadata: Metadata = {
  title: "Subprocessors — EXFCT",
  description: "Authorized third-party and ecosystem subprocessors for CIVITAS GROUP LLC (d/b/a EXFCT).",
}

export default function TrustSubprocessorsPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Governance"
      title="Subprocessors"
      lastUpdated="December 4, 2026"
      tagline="Authorized Third-Party & Ecosystem Processors · Last updated December 4, 2026"
    >
      <SubprocessorsSections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
