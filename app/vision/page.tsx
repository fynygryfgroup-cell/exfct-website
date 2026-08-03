import type { Metadata } from 'next'
import FutureOfRtfct from '@/components/marketing/FutureOfRtfct'
import PricingCta from '@/components/marketing/PricingCta'
import WhatIsRtfct from '@/components/marketing/WhatIsRtfct'

export const metadata: Metadata = {
  title: 'Vision — What RTFCT Is and What It Will Become — RTFCT',
  description:
    'RTFCT today: the rtfct artifact, the VLT vault, policy packs for every jurisdiction, and court-ready attestations in every tier. RTFCT tomorrow: Interceptor GA, unified compliance intelligence, the edge, and the ethical kernel.',
}

export default function VisionPage() {
  return (
    <main className="bg-[#050505] text-white font-montserrat min-h-full">
      <section className="px-8 lg:px-20 pt-16 pb-10 max-w-5xl">
        <p className="text-[13px] uppercase tracking-[0.2em] mb-4 text-[#C9A227]">Vision</p>
        <h1 className="uppercase font-light leading-[1.08] text-[clamp(2rem,4.5vw,3.5rem)]">
          What RTFCT is, and what it will become
        </h1>
        <p className="text-lg font-normal text-white/70 max-w-3xl leading-relaxed mt-6">
          Two questions decide whether a compliance platform is worth committing to: what does it
          do the day it is switched on, and what will it still be doing when the law moves. This
          page answers both.
        </p>
      </section>

      <WhatIsRtfct />
      <FutureOfRtfct />

      <PricingCta
        heading="Every tier carries the whole standard. Choose the volume."
        label="Explore Plans"
        secondary={{ label: 'Read the Roadmap', href: '/roadmap' }}
      />
    </main>
  )
}
