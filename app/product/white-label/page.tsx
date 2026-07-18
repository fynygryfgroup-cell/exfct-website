import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "White Label — Product — RTFCT",
  description: "Deliver RTFCT structural compliance under your own brand — white-label evidence substrate for platforms and integrators.",
}

export default function ProductWhiteLabelPage() {
  return (
    <SubPage
      kicker="Product"
      title="White Label"
      intro="Offer structural AI compliance under your own brand. The RTFCT substrate, delivered white-label to platforms, MSPs, and integrators."
      sections={[{"heading":"Your Brand, Our Substrate","body":"The full enforcement and evidence stack, presented as your product, with sovereign isolation per end-customer."},{"heading":"Multi-Tenant Vaults","body":"Provision sub-vaults per client under a parent vault, preserving data ownership boundaries."},{"heading":"Partner Economics","body":"Licensing and treasury relay built for resale, with automated onboarding for institutional billing."},{"heading":"Get Started","body":"White-label engagements begin with the Vanguard Cohort. Speak to us about partner provisioning and scope."}]}
    />
  )
}
