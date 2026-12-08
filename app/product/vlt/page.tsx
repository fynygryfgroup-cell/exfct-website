import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'

export const metadata: Metadata = {
  title: "VLT — Verified Ledger Technology — EXFCT",
  description: "The evidentiary storage substrate. Append-only, SHA3-256 sealed storage with jurisdiction-aware retention, included on every tier.",
}

export default function ProductVltPage() {
  return (
    <ProductDossier
      subtitle="Verified Ledger Technology — The Evidentiary Storage Substrate"
      title="VLT: Security Through Immutable Preservation"
      statusLabel="Included on every tier"
      breadcrumb={[
        { label: 'Product', href: '/product' },
        { label: 'The Suite', href: '/product#suite' },
        { label: 'VLT' },
      ]}
      whatItIs="Append-only, SHA3-256 cryptographically sealed storage and Merkle attestation engine. Included standard across all tiers (Emergent through Sovereign)."
      overview={
        <p>
          Records are only as good as the vault that holds them. VLT is the evidentiary storage substrate
          beneath Record, Clearance, and Tribunal: every Machine-Readable Artifact (MRA) they produce is sealed
          into VLT and cryptographically linked to the entry preceding it, creating an unbroken chain of custody.
          Jurisdiction-aware retention defaults to 1,095 days (3 years) across all tiers and extends to 1,460
          days (4 years) for California ADMT employment rules, or scales to HIPAA, SOX, and DORA statutory
          windows. Self-signed attestations are generated automatically upon demand, making tamper-evident
          evidentiary exports accessible in a single click.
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
          term: 'Signed Export Engine',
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
      ctaStrip={{ current: '/product/vlt' }}
    />
  )
}
