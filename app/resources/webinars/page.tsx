import PricingCta from '@/components/marketing/PricingCta'
import type { Metadata } from 'next'
import { ResourceCard, ResourceHeader } from '@/components/resources/ResourceChrome'
import { formatDate, getWebinars } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Webinars — Resources — EXFCT',
  description: 'Recorded briefings on AI compliance, enforcement timelines, and evidence architecture.',
}

export default function WebinarsIndexPage() {
  const webinars = getWebinars()

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[{ label: 'Resources', href: '/resources' }, { label: 'Webinars' }]}
        kicker="Intelligence Archive"
        title="Webinars"
        intro="Recorded briefings for compliance, legal, and engineering leadership. Slide scripts and decks are published alongside each session."
      />
      <section className="px-8 pb-24 lg:px-20">
        <div className="grid max-w-6xl grid-cols-1 gap-px bg-white/15 md:grid-cols-2">
          {webinars.map((webinar) => (
            <ResourceCard
              key={webinar.slug}
              href={`/resources/webinars/${webinar.slug}`}
              kicker="Briefing"
              title={webinar.title}
              description={webinar.subtitle}
              badge={webinar.videoUrl ? undefined : 'Slides Available'}
              meta={`${formatDate(webinar.date)}  ·  ${webinar.duration.toUpperCase()}  ·  ${webinar.slides.length} SLIDES`}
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
