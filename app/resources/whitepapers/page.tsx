import PricingCta from '@/components/marketing/PricingCta'
import type { Metadata } from 'next'
import {
  RegulationRegistryBanner,
  ResourceCard,
  ResourceHeader,
} from '@/components/resources/ResourceChrome'
import { formatDate, getWebinars, getWhitepapers, readingMinutes } from '@/lib/content'

export const metadata: Metadata = {
  title: 'White Papers & Briefings — Intelligence — EXFCT',
  description:
    'Long-form architectural and regulatory analyses and executive slide briefings available for review and PDF download.',
}

export default function WhitepapersIndexPage() {
  const whitepapers = getWhitepapers()
  const briefings = getWebinars()

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[{ label: 'Intelligence', href: '/resources' }, { label: 'White Papers & Briefings' }]}
        kicker="Intelligence"
        title="White Papers & Briefings"
        intro="Long-form architectural and regulatory analyses available for executive review and PDF download."
      />
      <section className="px-8 pb-24 lg:px-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px bg-white/15 md:grid-cols-2">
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
          {briefings.map((briefing) => (
            <ResourceCard
              key={briefing.slug}
              href={`/resources/webinars/${briefing.slug}`}
              kicker="SLIDE BRIEFING"
              title={briefing.title}
              description={briefing.subtitle}
              meta={`${formatDate(briefing.date)}  ·  ${briefing.slides.length} SLIDES`}
            />
          ))}
        </div>
      </section>
      <RegulationRegistryBanner />
      <PricingCta
        heading="The intelligence archive is open. Structural coverage starts here."
        label="Licensing & Plans"
        secondary={{ label: 'Map Your Exposure', href: '/exposure' }}
      />
    </main>
  )
}
