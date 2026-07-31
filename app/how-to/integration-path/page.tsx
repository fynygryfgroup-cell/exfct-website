import type { Metadata } from 'next'
import HowToPage, { HowToSection, HowToTerms } from '@/components/HowToPage'

export const metadata: Metadata = {
  title: "Integration Path — How To — RTFCT",
  description: "Sidecar architecture and inference pipelines: zero proxy routing, sub-millisecond overhead, Bring Your Own Policy.",
}

const PIPELINE = `[ YOUR APPLICATION ]  -->  [ LOCAL RTFCT SIDECAR ]  -->  [ MODEL ENDPOINT ]
                                   |
                          (SHA3-256 Seal)
                                   |
                           [ VLT VAULT LOG ]`

export default function HowToIntegrationPathPage() {
  return (
    <HowToPage
      eyebrow="Pipeline Integration Path"
      subtitle="Technical Integration"
      title="Sidecar Architecture & Inference Pipelines"
      source="/how-to/integration-path"
    >
      <HowToSection heading="Overview">
        <p>
          The biggest operational risk in AI guardrails is latency and proxy failure. Traditional
          security tools route your LLM traffic through third-party servers, adding hundreds of
          milliseconds of latency and introducing massive security vulnerabilities. RTFCT
          Interceptor operates as a local sidecar wrapper.
        </p>
        <pre
          className="overflow-x-auto p-6 text-[11px] leading-relaxed text-white/70 bg-[#0A0A1A]"
          style={{ border: '1px solid rgba(255,255,255,0.15)' }}
        >
          <code>{PIPELINE}</code>
        </pre>
      </HowToSection>

      <HowToSection heading="Why Sidecar Wins">
        <HowToTerms
          items={[
            {
              term: 'Zero Proxy Routing',
              body: 'Your data flows directly from your server to your LLM provider (OpenAI, AWS Bedrock, Anthropic, or local Ollama instances). RTFCT never acts as a middleman proxy.',
            },
            {
              term: 'Sub-Millisecond Overhead',
              body: 'Local evaluation adds under 2ms latency overhead, ensuring your user experience remains lightning-fast.',
            },
            {
              term: 'Bring Your Own Policy (BYOP)',
              body: 'Upload policy rules formatted in YAML or JSON directly into the sidecar. The engine evaluates requests locally before forwarding them to the model endpoint.',
            },
          ]}
        />
      </HowToSection>
    </HowToPage>
  )
}
