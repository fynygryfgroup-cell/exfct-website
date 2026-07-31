import type { Metadata } from 'next'
import Link from 'next/link'
import ProductDossier from '@/components/ProductDossier'
import ProductDemandAction from '@/components/ProductDemandAction'

export const metadata: Metadata = {
  title: "Interceptor — Inference-Time Enforcement — RTFCT",
  description: "The go/no-go engine. Interceptor evaluates every AI interaction at inference time. Block, quarantine, or alert. Zero added latency.",
}

const EU_BADGE = {
  background: '#CC5500',
  color: '#FFFFFF',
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
    >
      <section className="px-8 lg:px-20 pb-24 max-w-5xl">
        <div className="relative border p-8 lg:p-10" style={{ borderColor: 'rgba(255,255,255,0.15)', backgroundColor: '#0A0A1A' }}>
          <div
            className="absolute top-0 right-0 px-3 py-1.5 text-[12px] font-light uppercase tracking-[0.15em]"
            style={{ backgroundColor: EU_BADGE.background, color: EU_BADGE.color }}
          >
            EU AI ACT READY
          </div>

          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
            Interceptor Core with EU-Specific Policy Packs
          </p>
          <h2 className="text-2xl font-light uppercase leading-tight mb-6">
            EU AI Act Enforcement (Article 50 Ready)
          </h2>

          <p className="text-sm font-normal text-white/70 leading-relaxed mb-6">
            Interceptor enforces EU AI Act Article 50 transparency and disclosure requirements at
            inference time. Deploy the same sidecar architecture with EU-specific policy packs to:
          </p>

          <ul className="text-sm font-normal text-white/70 leading-relaxed list-disc pl-5 space-y-2 mb-8">
            <li>Log all high-risk AI interactions (Annex III alignment).</li>
            <li>Generate attestations for regulatory requests.</li>
            <li>Flag non-compliant outputs before they reach users.</li>
            <li>Retain records for 1,095+ days (exceeds EU maximum logging requirements).</li>
          </ul>

          <h3 className="text-sm font-light uppercase tracking-[0.2em] mb-4 text-white">
            Key Features for EU
          </h3>
          <ul className="text-sm font-normal text-white/70 leading-relaxed list-disc pl-5 space-y-2 mb-8">
            <li>
              <strong className="font-normal text-white">Pre-configured EU Policy Packs:</strong>{' '}
              GDPR, AI Act Annex I/III, ePrivacy.
            </li>
            <li>
              <strong className="font-normal text-white">Jurisdiction-Aware Retention:</strong>{' '}
              Automatically adjusts to EU mandates.
            </li>
            <li>
              <strong className="font-normal text-white">Court-Ready Attestations:</strong>{' '}
              Exports in EU-compliant formats (PDF/JSON with embedded hashes).
            </li>
            <li>
              <strong className="font-normal text-white">Zero Latency:</strong> No proxy
              routing—sidecar deployment in your infrastructure.
            </li>
          </ul>

          <h3 className="text-sm font-light uppercase tracking-[0.2em] mb-4 text-white">
            Use Cases
          </h3>
          <ul className="text-sm font-normal text-white/70 leading-relaxed list-disc pl-5 space-y-2 mb-10">
            <li>
              <strong className="font-normal text-white">High-Risk AI Systems:</strong> Enforce
              Article 6 (risk management) and Article 10 (data governance).
            </li>
            <li>
              <strong className="font-normal text-white">Transparency Obligations:</strong>{' '}
              Automate Article 13 (transparency to users) and Article 50 (disclosure to
              authorities).
            </li>
            <li>
              <strong className="font-normal text-white">Cross-Border Compliance:</strong> Single
              deployment for EU + US (no duplicate systems).
            </li>
          </ul>

          <Link
            href="/connect?pack=eu"
            className="inline-block text-xs tracking-[0.18em] uppercase px-7 py-4 border transition-colors duration-300"
            style={{ color: '#C9A227', borderColor: '#C9A227' }}
          >
            Deploy for EU AI Act &rarr;
          </Link>
        </div>
      </section>
    </ProductDossier>
  )
}
