import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "What's New — RTFCT",
  description: 'Release notes for the RTFCT substrate: policy waves, Interceptor delivery, and evidence ledger changes.',
}

export default function ChangelogPage() {
  return (
    <SubPage
      kicker="What's New"
      title="Changelog"
      intro="Substantive changes to the RTFCT substrate — policy waves, ledger behaviour, and delivery milestones. Structural claims only; nothing is listed here before it ships."
      sections={[
        {
          heading: 'Policy Waves',
          body: 'Versioned enforcement rulesets are published per jurisdiction. Each wave records the obligations it satisfies and the date it entered force.',
        },
        {
          heading: 'Evidence Ledger',
          body: 'Changes to signing, chaining, and export behaviour in the VLT ledger, including retention and discovery-export format revisions.',
        },
        {
          heading: 'Interceptor',
          body: 'Inference-time enforcement delivery milestones. Pre-order tiers are activated in the order they were reserved.',
        },
        {
          heading: 'Site & Portal',
          body: 'Navigation, documentation, and portal changes affecting licensed operators. Breaking changes are announced to onboarding contacts first.',
        },
      ]}
    />
  )
}
