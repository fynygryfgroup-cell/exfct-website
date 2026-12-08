import { PageBanner } from '@/components/templates'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'SuperMenu — EXFCT',
  description: 'The complete EXFCT site index: every surface, in one place.',
}

const GOLD = '#C9A227'

const GROUPS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Suite Overview', href: '/product' },
      { label: 'VLT Ledger', href: '/product/vlt' },
      { label: 'Record Capture', href: '/product/record' },
      { label: 'Clearance Gateway', href: '/product/clearance' },
      { label: 'Tribunal Guard', href: '/product/tribunal' },
      { label: 'EXFCT: The Attestation', href: '/product/exfct' },
      { label: 'Platform Evolution', href: '/product#evolution' },
    ],
  },
  {
    heading: 'Verticals',
    links: [
      { label: 'All Verticals', href: '/verticals' },
      { label: 'Healthcare', href: '/verticals/healthcare' },
      { label: 'Finance', href: '/verticals/finance' },
      { label: 'Legal', href: '/verticals/legal' },
      { label: 'Government', href: '/verticals/government' },
      { label: 'Human Resources', href: '/verticals/human-resources' },
    ],
  },
  {
    heading: 'How To',
    links: [
      { label: 'Deployment Architecture', href: '/how-to/architecture' },
      { label: 'Interactive Quickstart', href: '/how-to/quickstart' },
      { label: 'Client Portal', href: '/portal' },
    ],
  },
  {
    heading: 'Enforcement',
    links: [
      { label: 'Enforcement Calendar', href: '/roadmap' },
      { label: 'US Coverage', href: '/coverage/us' },
      { label: 'EU & UK Coverage', href: '/coverage/eu' },
      { label: 'Regulatory Feed', href: '/regulatory-feed' },
    ],
  },
  {
    heading: 'Intelligence',
    links: [
      { label: 'White Papers & Briefings', href: '/resources/whitepapers' },
      { label: 'Enforcement Docket', href: '/resources/docket' },
      { label: 'Engineering & Analysis', href: '/resources/blog' },
    ],
  },
  {
    heading: 'Commercial',
    links: [
      { label: 'Exposure Calculator', href: '/exposure' },
      { label: 'Licensing & Plans', href: '/plans' },
      { label: "Founder's Pass", href: '/founders-pass' },
      { label: 'Partners', href: '/partners' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Legal & Agreements',
    links: [
      { label: 'Website Terms of Use', href: '/legal/terms' },
      { label: 'Privacy & Cookie Notice', href: '/legal/privacy' },
      { label: 'Acceptable Use Policy', href: '/legal/aup' },
      { label: 'Master Services Agreement', href: '/legal/msa' },
      { label: 'Service Level Addendum', href: '/legal/sla' },
      { label: 'Partner Agreement', href: '/legal/partner-agreement' },
    ],
  },
  {
    heading: 'Organization & Trust',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Security & Cryptographic Architecture', href: '/trust/security' },
      { label: 'Data Processing Addendum', href: '/legal/dpa' },
      { label: 'Subprocessors', href: '/trust/subprocessors' },
      { label: 'Account', href: '/login' },
    ],
  },
]

export default function SuperMenuPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif] min-h-full">
      <PageBanner size="info" eyebrow={"System Index"} title={"SuperMenu"} />
      <section className="px-8 lg:px-20 pt-16 pb-12 max-w-5xl">
        <p className="mx-auto text-center text-lg font-normal text-white/70 max-w-3xl leading-relaxed">
          Every surface on exfct.com, in one place. No anchors, no hidden routes.
        </p>
      </section>

      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
          {GROUPS.map((g) => (
            <div key={g.heading} className="border-t pt-6" style={{ borderColor: 'rgba(255,255,255,0.15)' }}>
              <h2 className="text-[11px] uppercase tracking-[0.14em] mb-4" style={{ color: GOLD }}>
                {g.heading}
              </h2>
              <ul className="flex flex-col gap-3">
                {g.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="text-[11px] uppercase tracking-[0.14em] text-white hover:text-[#CC5500]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
