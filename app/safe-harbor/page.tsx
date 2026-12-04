import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"
import { CryptographicWarrantySections } from "@/components/legal/documents/cryptographic-warranty-sections"

export const metadata: Metadata = {
  title: "Cryptographic Integrity & Verification Warranty — EXFCT",
  description:
    "Cryptographic algorithms, key-management boundaries, hash-chain architecture, and evidentiary verification artifacts for EXFCT.",
}

export default function SafeHarborPage(): JSX.Element {
  return (
    <LegalArticle
      eyebrow="Trust & Cryptography"
      title="Cryptographic Integrity & Verification Warranty"
      lastUpdated="December 4, 2026"
    >
      <CryptographicWarrantySections primitives={createLegalPrimitives("December 4, 2026")} />
    </LegalArticle>
  )
}
