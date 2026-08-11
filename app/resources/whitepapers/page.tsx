import PricingCta from '@/components/marketing/PricingCta'
import type { Metadata } from 'next'
import { ResourceCard, ResourceHeader } from '@/components/resources/ResourceChrome'
import { formatDate, getWhitepapers, readingMinutes } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Whitepapers — Resources — RTFCT',
  description:
    'RTFCT whitepapers on regulatory theatre, the cost of inaction, inference-time enforcement, and the structural compliance imperative.',
}

export default function WhitepapersIndexPage() {
  const whitepapers = getWhitepapers()

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[{ label: 'Resources', href: '/resources' }, { label: 'Whitepapers' }]}
        kicker="Intelligence Archive"
        title="Whitepapers"
        intro="Long-form regulatory and technical analysis. Every paper is published from its markdown source and is available as a generated PDF."
      />
      <section className="px-8 pb-24 lg:px-20">
        <div className="grid max-w-6xl grid-cols-1 gap-px bg-white/15 md:grid-cols-2">
          {whitepapers.map((paper) => (
            <ResourceCard
              key={paper.slug}
              href={`/resources/whitepapers/${paper.slug}`}
              kicker={`WP${paper.order}`}
              title={paper.title}
              description={paper.subtitle || undefined}
              meta={`${formatDate(paper.published)}  ·  ${readingMinutes(paper.words)} MIN READ`}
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
