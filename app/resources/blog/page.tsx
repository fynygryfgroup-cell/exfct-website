import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Blog — Resources — RTFCT",
  description: "RTFCT commentary on AI regulation, enforcement timelines, and the engineering of structural compliance.",
}

export default function ResourcesBlogPage() {
  return (
    <SubPage
      kicker="Resources"
      title="Blog"
      intro="Commentary on AI regulation, enforcement timelines, and the engineering of structural compliance."
      sections={[{"heading":"Regulatory Watch","body":"Timely analysis of new statutes, executive orders, and enforcement actions across the global patchwork."},{"heading":"Engineering Notes","body":"How the Interceptor, VLT, and policy waves are built — architecture decisions and trade-offs."},{"heading":"Field Perspectives","body":"Practical guidance for GCs, CISOs, and compliance leaders operating AI under overlapping regimes."},{"heading":"Subscribe","body":"The blog is public. Enter your work email to receive the regulatory feed and new analysis as it publishes."}]}
    />
  )
}
