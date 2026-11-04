import type { Metadata } from 'next'
import HowToPage, { HowToSection, HowToTerms } from '@/components/HowToPage'

export const metadata: Metadata = {
  title: "Onboarding — How To — RTFCT",
  description: "Instant provisioning: zero consultants, zero delays. The 20-minute self-service deployment path.",
}

export default function HowToOnboardingPage() {
  return (
    <HowToPage
      eyebrow="Self-Service Onboarding & Provisioning"
      subtitle="Deployment Architecture"
      title="Instant Provisioning: Zero Consultants, Zero Delays"
      source="/how-to/onboarding"
    >
      <HowToSection heading="Overview">
        <p>
          Enterprise compliance should not require a six-week professional services engagement.
          RTFCT-Connect is built for engineering teams that need immediate execution. From token
          generation to your first intercepted inference call, the setup path is entirely automated,
          self-serve, and verified by code — not sales reps.
        </p>
      </HowToSection>

      <HowToSection heading="The 20-Minute Deployment Path">
        <p>
          While network topologies vary, the hosted gateway is designed for a 20-minute
          target setup timeline:
        </p>
        <HowToTerms
          items={[
            {
              term: 'Minutes 00–05',
              body: 'Automated account creation via RTFCT-Connect and instant cryptographic tenant key generation.',
            },
            {
              term: 'Minutes 05–12',
              body: 'Point your existing OpenAI-compatible client at the Interceptor base URL with your tenant key.',
            },
            {
              term: 'Minutes 12–20',
              body: 'Policy pack assignment and a test request in watch-only mode.',
            },
          ]}
        />
      </HowToSection>

      <HowToSection heading="Account Provisioning Mechanics">
        <p>
          The moment payment is authorized, our automated control plane provisions your isolated
          tenant environment. Your cryptographic keys, VLT vault handles, and API credentials are
          generated instantly. Account setup initiates before invoicing processing completes —
          ensuring zero gap between intent and infrastructure execution.
        </p>
      </HowToSection>
    </HowToPage>
  )
}
