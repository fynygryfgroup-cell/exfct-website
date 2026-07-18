import type { Metadata } from 'next'
import ProductPage from '@/components/ProductPage'

export const metadata: Metadata = {
  title: "Civitas Heart — The Ethical Kernel — RTFCT",
  description: "Civitas Heart evaluates AI decisions against ethical frameworks - the moral attestation layer above legal compliance.",
}

export default function ProductCivitasHeartPage() {
  return (
    <ProductPage
      subtitle="The Ethical Kernel"
      statusLabel="Roadmap"
      body="Compliance is the floor. Ethics is the ceiling. Civitas Heart evaluates AI decisions against ethical frameworks - deontological, consequentialist, and virtue-based modules - not just regulatory checklists. It generates the moral attestation layer that sits above legal compliance. For boards, for ethics committees, for institutions that need to prove they did the right thing, not just the legal thing."
      ctas={[
        { kind: "notify", label: "Notify Me", product: "civitas-heart", thanks: "Thank you. We will notify you when Civitas Heart enters general availability." },
      ]}
    />
  )
}
