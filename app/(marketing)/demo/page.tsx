import type { Metadata } from "next"
import { ComingSoon } from "@/components/marketing"

export const metadata: Metadata = {
  title: "Request a Demo — RTFCT",
  description:
    "Schedule a guided walkthrough of the RTFCT evidence substrate and Interceptor enforcement gateway.",
}

export default function DemoPage(): JSX.Element {
  return (
    <ComingSoon
      eyebrow="Guided Walkthrough"
      status="BY REQUEST"
      title="Schedule a sovereign walkthrough"
      description="Live demonstrations of the RTFCT substrate — VLT ledger, Interceptor gateway, and forensic artifact generation — are arranged directly with our onboarding team during the current phase. Reach out and we will provision a session mapped to your regulatory sector."
      primaryCta={{ label: "Request a Walkthrough →", href: "/contact" }}
      secondaryCta={{ label: "Apply for Vanguard", href: "/vanguard" }}
    />
  )
}
