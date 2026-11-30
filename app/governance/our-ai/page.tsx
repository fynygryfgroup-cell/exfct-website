import type { Metadata } from "next"
import { InfoPage } from "@/components/templates"

export const metadata: Metadata = {
  title: "How We Govern Our AI — EXFCT",
  description: "We use it ourselves.",
}

export default function GovernanceOurAiPage(): JSX.Element {
  return (
    <InfoPage eyebrow="Governance" title="How We Govern Our AI" tagline="We use it ourselves" status="In preparation">
      <div className="mx-auto max-w-3xl space-y-5 text-base font-normal leading-relaxed text-white/70">
        <p>EXFCT runs its own AI workforce through the Clearance, in blocking mode, under the same policy packs and evidence chain customers use. Every decision is sealed as evidence.</p>
        <p>A full account of the rules we apply to our own AI, and how changes to them are approved, is in preparation.</p>
        <p className="pt-6">
          <a href="/product/clearance" className="prague-btn">
            <span className="a-btn-line" />
            SEE THE CLEARANCE →
          </a>
        </p>
      </div>
    </InfoPage>
  )
}
