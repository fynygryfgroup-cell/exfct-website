import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "VLT — Product — RTFCT",
  description: "Verified Ledger Technology: immutable 1,095-day storage of AI interaction logs, cryptographically signed and court-ready.",
}

export default function ProductVltPage() {
  return (
    <SubPage
      kicker="Product"
      title="VLT — Verified Ledger Technology"
      intro="Verified Ledger Technology is the immutable record beneath RTFCT — 1,095 days of tamper-evident, cryptographically-signed AI interaction logs."
      sections={[{"heading":"1,095-Day Retention","body":"The retention anchor. In court, history is evidence and its absence is liability. VLT holds the full record for the mandated floor."},{"heading":"Cryptographic Integrity","body":"Each entry is SHA3-256 signed and chained, producing court-ready artifacts that demonstrate the record has not been altered."},{"heading":"Discovery-Ready Export","body":"Structured export of the evidence ledger for regulators and litigation, mapped to the requesting jurisdiction."},{"heading":"Sovereign Storage","body":"Records live in the licensee’s isolated vault — data ownership by construction, not by contract alone."}]}
    />
  )
}
