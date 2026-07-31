import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'
import ProductDemandAction from '@/components/ProductDemandAction'

export const metadata: Metadata = {
  title: "Interceptor — Inference-Time Enforcement — RTFCT",
  description: "The go/no-go engine. Interceptor evaluates every AI interaction at inference time. Block, quarantine, or alert. Zero added latency.",
}

export default function ProductInterceptorPage() {
  return (
    <ProductDossier
      subtitle="Inference-Time Enforcement"
      title="RTFCT Interceptor"
      statusLabel="Phase II — Coming Soon"
      whatItIs="The go/no-go engine. Evaluates every AI interaction at the point of generation before the response reaches the user."
      overview={
        <p>
          Policy is not documentation — policy is architecture. Interceptor evaluates every AI
          interaction in real time at inference. Bring Your Own Policy (BYOP) or activate the
          Civitas Heart ethical kernel. Block, quarantine, or alert. Risk-scored. Automated.
          Invisible to the end user. Zero added network latency. Zero proxy routing.
        </p>
      }
      features={[
        {
          term: 'Inference-Time Policy Interception',
          body: 'Evaluates prompts and completions in memory before payload delivery to the client application.',
        },
        {
          term: 'Bring Your Own Policy (BYOP) Engine',
          body: 'Ingest custom corporate policies, statutory frameworks, or ethical rules formatted in standard YAML/JSON without vendor lock-in.',
        },
        {
          term: 'Dynamic 1–100 Risk Scoring',
          body: 'Granular, interaction-level risk scoring with user-configurable enforcement thresholds.',
        },
        {
          term: 'Automated Remediation Workflows',
          body: 'Immediate automated execution — block payload, quarantine for review, or generate alert — without human intervention delays.',
        },
        {
          term: 'Zero-Latency Sidecar Architecture',
          body: 'Executes locally inside your cluster as a sidecar process, eliminating third-party proxy routing and network hops.',
        },
      ]}
      useCases={{
        heading: 'Enterprise Use Cases',
        items: [
          {
            term: 'Enterprise Chatbot Governance',
            body: 'Intercept and block toxic, hallucinated, or non-compliant outputs before they are displayed to internal or external users.',
          },
          {
            term: 'Automated HR & Hiring Tools',
            body: 'Real-time screening to identify and flag discriminatory bias in automated recruitment scoring pipelines.',
          },
          {
            term: 'Financial Model Protection',
            body: 'Prevent inadvertent PII/PHI disclosure, insider data leaks, or algorithmic drift in production models.',
          },
        ],
      }}
      actions={
        <ProductDemandAction
          action={{ kind: 'preorder', label: 'Pre-order', code: 'interceptor_preorder_forensic' }}
        />
      }
    />
  )
}
