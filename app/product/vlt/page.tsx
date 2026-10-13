import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'

export const metadata: Metadata = {
  title: "VLT — The Vault — RTFCT",
  description: "Hash-chained, time-locked, geographically distributed preservation with jurisdiction-aware retention.",
}

export default function ProductVltPage() {
  return (
    <ProductDossier
      subtitle="The Vault"
      title="VLT: Security Through Immutable Preservation"
      whatItIs="Hash-chained storage with jurisdiction-aware retention."
      overview={
        <p>
          Records are only as good as the vault that holds them. VLT is a hash-chained, time-locked,
          and geographically distributed preservation substrate. Every rtfct filed into VLT is
          cryptographically linked to the entry preceding it, creating an unbroken chain of custody.
          Every retention window is jurisdiction-aware and dynamically calculated: 1,095 days meets or
          exceeds most current AI-specific retention floors and extends where longer windows apply. Self-signed attestations are generated automatically
          upon demand, making court-ready evidentiary exports accessible in a single click.
        </p>
      }
      features={[
        {
          term: 'Hash-Chained Immutability',
          body: 'Uses SHA3-256 cryptographic linkage where every record incorporates the header hash of the previous record, preventing retroactive record injection or deletion.',
        },
        {
          term: 'Jurisdiction-Aware Retention',
          body: 'Time-locked preservation engines mapped directly to statutory deadlines (EU AI Act high-risk systems, US state AI frameworks, UK post-Brexit rules).',
        },
        {
          term: 'Automated Self-Signed Attestations',
          body: 'The system generates automated cryptographic proof-of-custody certificates verifying unbroken vault storage since time of generation.',
        },
        {
          term: 'Court-Ready Export Engine',
          body: 'Export complete evidentiary packages across PDF, JSON, and CSV formats with embedded verification hashes and digital signatures.',
        },
        {
          term: 'Geographically Distributed Fault Tolerance',
          body: 'Multi-region, multi-cloud cryptographic distribution preventing single points of failure, data corruption, or single-jurisdiction seizure.',
        },
      ]}
      useCases={{
        heading: 'Evidentiary Use Cases',
        items: [
          {
            term: 'Litigation Support',
            body: 'Produce unalterable, time-stamped record sets during formal legal discovery to establish strict adherence to duty of care.',
          },
          {
            term: 'Regulatory Audit Response',
            body: 'Generate immediate, verifiable compliance dockets for inspection by the FTC, state Attorneys General, or EU national competent authorities.',
          },
          {
            term: 'Long-Term Model Lineage',
            body: 'Maintain permanent institutional memory across multiple generations of proprietary or open-source LLM deployments.',
          },
        ],
      }}
    />
  )
}
