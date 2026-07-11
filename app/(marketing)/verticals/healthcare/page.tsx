import type { Metadata } from "next"
import { ComingSoon } from "@/components/marketing"

export const metadata: Metadata = {
  title: "Healthcare Enforcement — RTFCT Verticals",
  description:
    "HIPAA-grade structural enforcement for clinical AI: PHI detection, redaction, and inference-time privacy.",
}

export default function HealthcareVerticalPage(): JSX.Element {
  return (
    <ComingSoon
      eyebrow="Vertical Enforcement · Healthcare"
      status="PENDING"
      title="HIPAA coverage for clinical AI"
      description="HIPAA coverage for AI systems requires PHI detection, redaction, and access logging at inference time. The dedicated Healthcare sector dossier is in preparation — see the sector overview on the Verticals hub in the meantime."
      tags={["HIPAA", "Clinical AI", "PHI redaction"]}
      secondaryCta={{ label: "Verticals Hub", href: "/verticals" }}
    />
  )
}
