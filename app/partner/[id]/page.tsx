import { PageBanner } from '@/components/templates'
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"

const GOLD = "#C9A227"

interface Partner {
  id: string
  name: string
}

// Strategic partner hidden pages (spec §IX). Co-branded Founder Pass landings.
const PARTNERS: Record<string, Partner> = {
  "stripe-atlas": { id: "stripe-atlas", name: "Stripe Atlas" },
  "customer-io": { id: "customer-io", name: "Customer.io" },
  "aws-activate": { id: "aws-activate", name: "AWS Activate" },
  "hugging-face": { id: "hugging-face", name: "Hugging Face" },
}

export function generateStaticParams() {
  return Object.keys(PARTNERS).map((id) => ({ id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const partner = PARTNERS[id]
  return {
    title: partner ? `RTFCT × ${partner.name} — Founder Pass` : "RTFCT Founder Pass",
    robots: { index: false, follow: false },
  }
}

export default async function PartnerLandingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const partner = PARTNERS[id]
  if (!partner) notFound()

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <PageBanner size="info" eyebrow={`RTFCT × ${partner.name}`} title={`The forensic layer for ${partner.name} builders.`} />
      <section className="px-6 lg:px-20 py-16 max-w-3xl mx-auto text-center">
        
        
        <p className="mx-auto text-center text-[#F0F0F0]/80 mb-10 max-w-2xl">
          Claim a Founder Pass: Core (RECORD) free immediately, Interceptor deferred until the Sovereign Gate unlocks.
        </p>
        <Link href={`/founder-pass?ref=${partner.id}`} className="prague-btn">
          <span className="a-btn-line" />
          Claim Founder Pass
        </Link>
      </section>
    </main>
  )
}
