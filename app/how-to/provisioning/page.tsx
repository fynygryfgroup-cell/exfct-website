import type { Metadata } from 'next'
import HowToPage, { HowToSection, HowToTerms } from '@/components/HowToPage'

export const metadata: Metadata = {
  title: "Provisioning — How To — EXFCT",
  description: "Immediate access and unattended support: credential dispatch, first intercept walkthrough, and usage telemetry.",
}

export default function HowToProvisioningPage() {
  return (
    <HowToPage
      eyebrow="Account Provisioning & Support Protocol"
      subtitle="Operational Protocol"
      title="Immediate Access & Unattended Support"
      source="/how-to/provisioning"
    >
      <HowToSection heading="Overview">
        <p>
          Our support protocol mirrors our technology: precise, asynchronous, and documented. By
          eliminating sales reps, account executives, and scheduling calls, we guarantee that
          technical inquiries are handled directly by the engineering team building the software.
        </p>
      </HowToSection>

      <HowToSection heading="What Happens After Purchase">
        <HowToTerms
          items={[
            {
              term: '1. Instant Credential Dispatch',
              body: 'Secure SSH keys, tenant UUIDs, and API tokens are delivered to your registered security contact via encrypted transmission.',
            },
            {
              term: '2. First Intercept Walkthrough',
              body: 'Follow our step-by-step code snippets to run your first test verification in under 5 minutes.',
            },
            {
              term: '3. Usage & Metering Telemetry',
              body: 'Monitor connected AI systems, interaction volumes, and VLT storage retention directly from your portal dashboard.',
            },
          ]}
        />
      </HowToSection>
    </HowToPage>
  )
}
