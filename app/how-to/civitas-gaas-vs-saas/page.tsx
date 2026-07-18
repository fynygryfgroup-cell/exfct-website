import type { Metadata } from 'next'
import SubPage from '@/components/SubPage'

export const metadata: Metadata = {
  title: "Civitas GaaS vs SaaS — How To — RTFCT",
  description: "Governance-as-a-Service versus traditional SaaS: why sovereign, single-tenant governance changes the compliance calculus.",
}

export default function HowToCivitasGaasVsSaasPage() {
  return (
    <SubPage
      kicker="How To"
      title="Civitas GaaS vs SaaS"
      intro="RTFCT is delivered as Governance-as-a-Service (GaaS), not conventional multi-tenant SaaS. The distinction is the whole point."
      sections={[{"heading":"Data Ownership","body":"GaaS keeps your evidence in your sovereign vault. SaaS typically pools tenant data in shared infrastructure."},{"heading":"Isolation","body":"Single-tenant vaults with capability-based access — not a shared database with row-level filters."},{"heading":"Evidentiary Independence","body":"Court-ready artifacts you control, verifiable without depending on the vendor’s continued operation."},{"heading":"Portability","body":"Governance is configuration over sovereign storage, so exit and portability are structural, not contractual afterthoughts."}]}
    />
  )
}
