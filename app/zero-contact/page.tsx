import type { Metadata } from 'next'
import HowToPage, { HowToSection, HowToTerms } from '@/components/HowToPage'

export const metadata: Metadata = {
  title: "Zero-Contact Onboarding — RTFCT",
  description: "Why zero-contact onboarding: compliance infrastructure must deploy at the speed of software, not the speed of a statement of work.",
}

export default function ZeroContactPage() {
  return (
    <HowToPage
      eyebrow="Strategic Manifesto"
      subtitle="Why Zero-Contact Onboarding?"
      title="The Philosophy of Frictionless Infrastructure"
      source="/zero-contact"
      supportFooter={false}
    >
      <HowToSection heading="The Position">
        <p>
          Traditional enterprise software vendors use sales calls, scoping sessions, and
          implementation consulting for two reasons: to hide complex setup processes, and to extract
          billable services revenue.
        </p>
        <p>
          For CIVITAS and RTFCT, that model is fundamentally incompatible with statutory compliance.
          When regulatory deadlines carry fines enforced by state attorneys general (e.g., up to $20,000 per violation under the Colorado Consumer Protection Act for SB 26-189 violations; 60-day cure period applies through 2029),
          organizations do not have 90 days to negotiate a statement of work. Compliance
          infrastructure must deploy at the speed of software.
        </p>
      </HowToSection>

      <HowToSection heading="The Three Consequences">
        <HowToTerms
          items={[
            {
              term: 'Immediate Legal Defensibility',
              body: 'Account provisioning initiates the second checkout completes. Your evidence chain begins logging within minutes, closing exposure windows immediately.',
            },
            {
              term: 'Zero Vendor Access to Payload Data',
              body: 'By eliminating implementation consultants, onboarding is self-service: your engineers change one base URL and keep control of their policy packs. Requests pass through the RTFCT gateway, and every decision is sealed as evidence in your tenant’s own chain.',
            },
            {
              term: 'Cooperative Economics',
              body: 'Removing sales overhead, solution architects, and account managers allows us to deliver enterprise-grade cryptographic infrastructure at a fraction of traditional enterprise software costs.',
            },
          ]}
        />
      </HowToSection>
    </HowToPage>
  )
}
