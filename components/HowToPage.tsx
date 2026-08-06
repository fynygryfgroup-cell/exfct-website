import type { ReactNode } from 'react'
import PricingCta from '@/components/marketing/PricingCta'
import SupportFooter from '@/components/SupportFooter'

const GOLD = '#C9A227'
const HAIRLINE = 'rgba(255,255,255,0.15)'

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

// Shared scaffold for the HOW TO specifications: gold subtitle, uppercase H1,
// structured body, and the required support-disclosure footer.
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
      <section className="px-8 lg:px-20 pt-16 pb-10 max-w-5xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-4">{eyebrow}</p>
        <p className="text-[13px] uppercase tracking-[0.2em] mb-4" style={{ color: GOLD }}>
          {subtitle}
        </p>
        <h1 className="uppercase font-light leading-[1.08] text-[clamp(2rem,4.5vw,3.5rem)]">
          {title}
        </h1>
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
    <section className="px-8 lg:px-20 pb-12 max-w-5xl">
      <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">{heading}</h2>
      <div className="text-base font-normal text-white/70 leading-relaxed max-w-3xl space-y-4">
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
        <div key={i.term} className="border-t py-5" style={{ borderColor: HAIRLINE }}>
          <dt className="text-[13px] uppercase tracking-[0.12em] mb-2" style={{ color: GOLD }}>
            {i.term}
          </dt>
          <dd className="text-sm font-normal text-white/70 leading-relaxed">{i.body}</dd>
        </div>
      ))}
    </dl>
  )
}
