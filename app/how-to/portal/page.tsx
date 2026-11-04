import type { Metadata } from 'next'
import HowToPage, { HowToSection, HowToTerms } from '@/components/HowToPage'

export const metadata: Metadata = {
  title: "Portal — How To — RTFCT",
  description: "Portal operations and evidence navigation: forensic record search, policy configuration, and attestation exports.",
}

export default function HowToPortalPage() {
  return (
    <HowToPage
      eyebrow="The Management Portal"
      subtitle="System Telemetry"
      title="Portal Operations & Evidence Navigation"
      source="/how-to/portal"
    >
      <HowToSection heading="Overview">
        <p>
          The RTFCT Portal is not a marketing dashboard or a vanity analytics suite. It is a
          high-density, forensic management console engineered for General Counsel, CISOs, and
          system auditors. It provides complete visibility into system telemetry, policy
          evaluations, and tamper-evident evidence exports.
        </p>
      </HowToSection>

      <HowToSection heading="Core Portal Capabilities">
        <HowToTerms
          items={[
            {
              term: 'Forensic Record Search & Discovery',
              body: 'Query millions of logged interactions by timestamp, model version, risk score, jurisdiction tag, or cryptographic hash without exposing underlying payload contents.',
            },
            {
              term: 'Policy Configuration Matrix',
              body: 'Assign, update, or swap active rule sets across your infrastructure in real time. Deploy pre-configured statutory packages (e.g., EU AI Act, Colorado SB 26-189) or custom corporate guardrails.',
            },
            {
              term: 'Attestation Export Engine',
              body: 'Single-click generation of The Attestation — a tamper-evident PDF, JSON, or CSV artifact complete with SHA3-256 verification chains and chain-of-custody seals.',
            },
          ]}
        />
      </HowToSection>
    </HowToPage>
  )
}
