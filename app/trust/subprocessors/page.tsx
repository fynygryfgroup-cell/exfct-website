import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"

export const metadata: Metadata = {
  title: "Subprocessors — EXFCT",
  description: "Third parties that process customer data.",
}

export default function TrustSubprocessorsPage(): JSX.Element {
  return (
    <InfoPage eyebrow="Governance" title="Subprocessors" tagline="Third parties that process customer data" status="In preparation">
      <div className="mx-auto max-w-3xl space-y-5 text-base font-normal leading-relaxed text-white/70">
        <p>This page will list every third party that processes customer data on EXFCT's behalf, what it does, and where it operates, with notice before any change.</p>
        <p>This list is in preparation. Request the current list through Contact.</p>
        <p className="pt-6">
          <a href="/contact" className="prague-btn">
            <span className="a-btn-line" />
            REQUEST THE CURRENT LIST →
          </a>
        </p>
      </div>
    </InfoPage>
  )
}
