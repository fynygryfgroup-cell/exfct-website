import PricingCta from '@/components/marketing/PricingCta'
import type { Metadata } from 'next'
import { ResourceCard, ResourceHeader } from '@/components/resources/ResourceChrome'
import { getVerticals } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Industry — Resources — EXFCT',
  description:
    'Sector intelligence for healthcare, finance, legal, government, enterprise, education, and AI providers, with US, EU, and global jurisdiction views.',
}

export default function IndustryIndexPage() {
  const verticals = getVerticals()

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[{ label: 'Resources', href: '/resources' }, { label: 'Industry' }]}
        kicker="Intelligence Archive"
        title="Industry"
        intro="Sector-specific exposure, enforcement timelines, and the architecture that answers them. Each vertical carries a United States, European Union, and global view."
      />
      <section className="px-8 pb-24 lg:px-20">
        <div className="grid max-w-6xl grid-cols-1 gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-3">
          {verticals.map((vertical) => (
            <ResourceCard
              key={vertical.slug}
              href={`/resources/industry/${vertical.slug}`}
              kicker="Vertical"
              title={vertical.name}
              description={vertical.summary}
              badge={vertical.status === 'pending' ? 'Coming Soon' : undefined}
              meta={vertical.regions.map((region) => region.flag).join('  ·  ')}
            />
          ))}
        </div>
      </section>
      <PricingCta
        heading="The archive is free. The coverage it describes starts here."
        label="See Pricing"
        secondary={{ label: 'Get Started', href: '/plans' }}
      />
    </main>
  )
}
