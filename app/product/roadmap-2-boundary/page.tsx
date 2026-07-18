import type { Metadata } from 'next'
import ProductPage from '@/components/ProductPage'

export const metadata: Metadata = {
  title: "Boundary — The Edge Protocol — RTFCT",
  description: "Boundary extends the rtfct standard to every edge node. Mobile, IoT, and autonomous systems.",
}

export default function ProductBoundaryPage() {
  return (
    <ProductPage
      subtitle="The Edge Protocol"
      statusLabel="Roadmap"
      body="AI is not just in the cloud. It is in your phone, your car, your medical device, your factory floor. Boundary extends the rtfct standard to every edge node. Mobile apps, IoT sensors, autonomous systems - all generate rtfcts and file to VLT. Offline-first. Queue and sync. No degradation of the cryptographic standard."
      ctas={[
        { kind: "notify", label: "Notify Me", product: "boundary", thanks: "Thank you. We will notify you when Boundary enters general availability." },
      ]}
    />
  )
}
