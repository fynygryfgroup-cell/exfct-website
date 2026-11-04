import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"

export const metadata: Metadata = {
  title: "Service Levels — RTFCT",
  description: "Availability and support commitments.",
}

export default function LegalSlaPage(): JSX.Element {
  return (
    <InfoPage eyebrow="Agreements" title="Service Levels" tagline="Availability and support commitments" status="In preparation">
      <div className="mx-auto max-w-3xl space-y-5 text-base font-normal leading-relaxed text-white/70">
        <p>Service levels describe availability targets, support response times, and how service credits work for each tier.</p>
        <p>This document is in preparation. Tier-specific commitments are confirmed in your MSA schedule.</p>
        <p className="pt-6">
          <a href="/contact" className="prague-btn">
            <span className="a-btn-line" />
            TALK TO US →
          </a>
        </p>
      </div>
    </InfoPage>
  )
}
