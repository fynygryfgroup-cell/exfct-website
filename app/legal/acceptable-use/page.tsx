import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"

export const metadata: Metadata = {
  title: "Acceptable Use Policy — RTFCT",
  description: "What the service may and may not be used for.",
}

export default function LegalAcceptableUsePage(): JSX.Element {
  return (
    <InfoPage eyebrow="Legal" title="Acceptable Use Policy" tagline="What the service may and may not be used for" status="In preparation">
      <div className="mx-auto max-w-3xl space-y-5 text-base font-normal leading-relaxed text-white/70">
        <p>The Acceptable Use Policy lists prohibited uses of RTFCT services and how violations are handled.</p>
        <p>This document is in preparation.</p>
        <p className="pt-6">
          <a href="/contact" className="prague-btn">
            <span className="a-btn-line" />
            QUESTIONS? CONTACT US →
          </a>
        </p>
      </div>
    </InfoPage>
  )
}
