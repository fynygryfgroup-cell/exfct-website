import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"
import { EarlyAccessForm } from "@/components/EarlyAccessForm"

export const metadata: Metadata = {
  title: "Request Early Access — RTFCT",
  description: "Request early access to RTFCT Record, Clearance and the Tribunal private preview.",
}

export default function EarlyAccessPage(): JSX.Element {
  return (
    <InfoPage eyebrow="Early Access" title="Request Early Access" tagline="Join the first deployments">
      <div className="mx-auto max-w-3xl space-y-5 text-base font-normal leading-relaxed text-white/70 text-center">
        <p>
          We are onboarding a limited number of organisations onto Record and Clearance, and selecting design
          partners for the Tribunal private preview. Tell us about your AI systems and we will reply directly.
        </p>
      </div>
      <EarlyAccessForm />
    </InfoPage>
  )
}
