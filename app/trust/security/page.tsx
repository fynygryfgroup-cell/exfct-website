import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"

export const metadata: Metadata = {
  title: "Security & Trust — EXFCT",
  description: "How evidence is protected.",
}

export default function TrustSecurityPage(): JSX.Element {
  return (
    <InfoPage eyebrow="Governance" title="Security & Trust" tagline="How evidence is protected" status="In preparation">
      <div className="mx-auto max-w-3xl space-y-5 text-base font-normal leading-relaxed text-white/70">
        <p>This page will describe how EXFCT seals evidence (SHA3-256 hashing, Ed25519 signatures, and a per-tenant hash chain), who can access what, and how to report a vulnerability.</p>
        <p>This document is in preparation. To report a security issue now, use Contact.</p>
        <p className="pt-6">
          <a href="/contact" className="prague-btn">
            <span className="a-btn-line" />
            REPORT A SECURITY ISSUE →
          </a>
        </p>
      </div>
    </InfoPage>
  )
}
