import type { Metadata } from "next"
import { ComingSoon } from "@/components/marketing"

export const metadata: Metadata = {
  title: "Government Enforcement — RTFCT Verticals",
  description:
    "FedRAMP, TRAIGA, and state-level AI governance for public-sector deployments.",
}

export default function GovernmentVerticalPage(): JSX.Element {
  return (
    <ComingSoon
      eyebrow="Vertical Enforcement · Government"
      status="PENDING"
      title="Public-sector AI governance"
      description="Government AI deployments face multi-framework coverage obligations from FedRAMP authorization to state-level ADMT laws. The dedicated Government sector dossier is in preparation — see the sector overview on the Verticals hub in the meantime."
      tags={["FedRAMP", "TRAIGA", "State-level"]}
      secondaryCta={{ label: "Verticals Hub", href: "/verticals" }}
    />
  )
}
