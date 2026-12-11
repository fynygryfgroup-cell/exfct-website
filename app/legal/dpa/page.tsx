import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"

export const metadata: Metadata = {
  title: "Data Processing Addendum — RTFCT",
  description: "GDPR Article 28.",
}

export default function LegalDpaPage(): JSX.Element {
  return (
    <InfoPage eyebrow="Agreements" title="Data Processing Addendum" tagline="GDPR Article 28" status="In preparation">
      <div className="mx-auto max-w-3xl space-y-5 text-base font-normal leading-relaxed text-white/70">
        <p>The Data Processing Addendum sets out how RTFCT processes personal data on a customer's behalf: subject matter, duration, categories of data, security measures, and sub-processing.</p>
        <p>This document is in preparation. Until it is published, request a copy through Contact.</p>
        <p className="pt-6">
          <a href="/contact" className="prague-btn">
            <span className="a-btn-line" />
            REQUEST THE DPA →
          </a>
        </p>
      </div>
    </InfoPage>
  )
}
