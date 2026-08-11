"use client"
import type { ReactNode } from 'react'
import Link from 'next/link'

interface PageLayoutProps {
  children: ReactNode
  /** Eyebrow text (gold subtitle above header) */
  eyebrow?: string
  /** Main page title */
  title?: string
  /** Subtitle/intro text */
  subtitle?: string
  /** Primary CTA buttons */
  ctas?: { label: string; href: string }[]
  /** Secondary CTA (less prominent) */
  secondaryCta?: { label: string; href: string }
  /** Show breadcrumbs */
  breadcrumbs?: { label: string; href: string }[]
  /** Two-column layout for below-fold */
  twoColumn?: boolean
  /** Sidebar content for two-column layout */
  sidebar?: ReactNode
}

/**
 * Standardized Page Layout Component
 * 
 * Above-the-Fold: CENTERED (eyebrow, title, subtitle, CTAs)
 * Below-the-Fold: LEFT-ALIGNED (content, with optional sidebar)
 * 
 * Usage:
 * <PageLayout eyebrow="Category" title="Page Title" subtitle="Description">
 *   <section>Content</section>
 * </PageLayout>
 */
export default function PageLayout({
  children,
  eyebrow,
  title,
  subtitle,
  ctas,
  secondaryCta,
  breadcrumbs,
  twoColumn = false,
  sidebar,
}: PageLayoutProps) {
  return (
    <main className="bg-[#050505] text-white font-montserrat min-h-full">
      {/* ABOVE-THE-FOLD: CENTERED */}
      <section className="rtfct-hero">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] font-light uppercase tracking-[0.2em] text-white/40">
              {breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-3">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-[#CC5500]">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/70">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        
        {eyebrow && <p className="rtfct-eyebrow">{eyebrow}</p>}
        {title && <h1 className="rtfct-header-xl">{title}</h1>}
        {subtitle && <p className="rtfct-body-lg mt-4 max-w-3xl mx-auto">{subtitle}</p>}
        
        {/* CTA Buttons - Centered */}
        {(ctas || secondaryCta) && (
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {ctas?.map((cta) => (
              <a key={cta.label} href={cta.href} className="rtfct-btn">
                {cta.label}
              </a>
            ))}
            {secondaryCta && (
              <a href={secondaryCta.href} className="rtfct-btn-secondary">
                {secondaryCta.label}
              </a>
            )}
          </div>
        )}
      </section>

      {/* BELOW-THE-FOLD: LEFT-ALIGNED (with optional sidebar) */}
      {twoColumn && sidebar ? (
        <div className="rtfct-section-two-col">
          <div className="column-primary">{children}</div>
          <div className="column-sidebar">{sidebar}</div>
        </div>
      ) : (
        <div className="rtfct-section">{children}</div>
      )}
    </main>
  )
}

// Pre-defined breadcrumb trails for common page types
export const BREADCRUMBS = {
  resources: [
    { label: 'Home', href: '/' },
    { label: 'Resources', href: '/resources' },
  ],
  product: [
    { label: 'Home', href: '/' },
    { label: 'Product', href: '/product' },
  ],
  howTo: [
    { label: 'Home', href: '/' },
    { label: 'How To', href: '/how-to/onboarding' },
  ],
  jurisdictions: [
    { label: 'Home', href: '/' },
    { label: 'Jurisdictions', href: '/jurisdictions' },
  ],
} as const
