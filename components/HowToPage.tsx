import type { ReactNode } from 'react'
import PricingCta from '@/components/marketing/PricingCta'
import SupportFooter from '@/components/SupportFooter'

export interface HowToPageProps {
  /** Small document label above the fold, e.g. "The Management Portal". */
  eyebrow: string
  subtitle: string
  title: string
  children: ReactNode
  /** Route recorded on support submissions. */
  source: string
  /** The strategic manifesto page carries no support footer. */
  supportFooter?: boolean
  /** Pricing exit, on by default — every how-to ends at a plan. */
  pricingCta?: boolean
}

// Shared scaffold for the HOW TO specifications: standardized gold subtitle,
// uppercase H1, structured body, and the required support-disclosure footer.
export default function HowToPage({
  eyebrow,
  subtitle,
  title,
  children,
  source,
  supportFooter = true,
  pricingCta = true,
}: HowToPageProps) {
  return (
    <main className="bg-[#050505] text-white font-montserrat min-h-full">
      <section className="rtfct-section max-w-5xl">
        <p className="rtfct-body-sm">{eyebrow}</p>
        <p className="rtfct-eyebrow">{subtitle}</p>
        <h1 className="rtfct-header-xl">{title}</h1>
      </section>

      {children}

      {pricingCta && (
        <PricingCta
          heading="Ready to run this for real?"
          label="Choose Your Plan"
          secondary={{ label: 'What RTFCT Is Today', href: '/vision' }}
        />
      )}

      {supportFooter && <SupportFooter source={source} />}
    </main>
  )
}

export function HowToSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="rtfct-section max-w-5xl">
      <h2 className="rtfct-header-md">{heading}</h2>
      <div className="rtfct-body-md space-y-4 max-w-3xl">
        {children}
      </div>
    </section>
  )
}

export interface HowToTerm {
  term: string
  body: ReactNode
}

// Gold-termed definition list, matching the product dossiers.
export function HowToTerms({ items }: { items: HowToTerm[] }) {
  return (
    <dl className="max-w-3xl">
      {items.map((i) => (
        <div key={i.term} className="border-t py-5" style={{ borderColor: 'rgba(255,255,255,0.15)' }}>
          <dt className="text-sm font-light uppercase tracking-[0.12em] text-white">{i.term}</dt>
          <dd className="mt-2 text-base font-normal text-white/70 leading-relaxed">{i.body}</dd>
        </div>
      ))}
    </dl>
  )
}

export function HowToCallout({ heading, body }: { heading: string; body: ReactNode }) {
  return (
    <section className="rtfct-section max-w-5xl">
      <h2 className="rtfct-header-md">{heading}</h2>
      <div className="rtfct-body-md space-y-4 max-w-3xl">{body}</div>
    </section>
  )
}
