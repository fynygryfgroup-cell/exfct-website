import type { Metadata } from "next"
import { LegalArticle } from "@/components/legal/LegalDoc"
import { MsaDocument } from "@/components/legal/MsaDocument"

export const metadata: Metadata = {
  title: "Master Services Agreement v2.6 — RTFCT",
  description: "CIVITAS LLC Master Services Agreement Version 2.6 (May 2026).",
}

export default function MsaPage(): JSX.Element {
  return (
    <LegalArticle>
      <p className="font-montserrat text-[11px] uppercase tracking-[0.12em] text-prague-bone/50">
        MSA-ID CIV-V2.6-MAY2026 · CIVITAS LLC · Sovereign instrumentation · Complete agreement §§1–9.18
      </p>
      <MsaDocument />
    </LegalArticle>
  )
}
