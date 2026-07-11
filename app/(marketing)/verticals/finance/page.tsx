import type { Metadata } from "next"
import { ComingSoon } from "@/components/marketing"

export const metadata: Metadata = {
  title: "Finance Enforcement — RTFCT Verticals",
  description:
    "Real-time supervision of AI-driven trading and advisory tools under SEC, FINRA, DORA, and Basel III.",
}

export default function FinanceVerticalPage(): JSX.Element {
  return (
    <ComingSoon
      eyebrow="Vertical Enforcement · Finance"
      status="PENDING"
      title="Structural supervision for financial AI"
      description="SEC, FINRA, DORA, and Basel III requirements demand real-time supervision of AI-driven trading, advisory, and communication tools. The dedicated Finance sector dossier is in preparation — see the sector overview on the Verticals hub in the meantime."
      tags={["SEC", "FINRA", "DORA", "Basel III"]}
      secondaryCta={{ label: "Verticals Hub", href: "/verticals" }}
    />
  )
}
