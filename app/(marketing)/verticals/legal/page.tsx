import type { Metadata } from "next"
import { ComingSoon } from "@/components/marketing"

export const metadata: Metadata = {
  title: "Legal Enforcement — RTFCT Verticals",
  description:
    "Structural AI governance for law firms: discovery, automated decision-making governance, and privilege-safe evidence.",
}

export default function LegalVerticalPage(): JSX.Element {
  return (
    <ComingSoon
      eyebrow="Vertical Enforcement · Legal"
      status="PENDING"
      title="Governance for law firms and legal AI"
      description="Attorney-client privilege, conflict detection, and court-ready evidentiary packages demand the highest standard of AI governance. The dedicated Legal sector dossier is in preparation — see the sector overview on the Verticals hub in the meantime."
      tags={["Law firms", "Discovery", "ADM governance"]}
      secondaryCta={{ label: "Verticals Hub", href: "/verticals" }}
    />
  )
}
