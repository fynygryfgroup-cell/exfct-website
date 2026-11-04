import type { ReactNode } from 'react'
import { FRAME } from '@/lib/frame'

// The three RTFCT page templates. Every routed page is one of:
//   T1 SectionHome — section landing: tall declarative banner, one centred column.
//   T2 SubSection  — sub-section: shorter declarative banner, then label | content rows.
//   T3 InfoPage    — document: no banner, title top-left, reading column + optional rail.
// Shared rules: one container, one headline style (Montserrat Light, caps,
// gold eyebrow), and a fixed start position below the frame for each template.

export const GOLD = '#C9A227'
export const ORANGE = '#CC5500'
export const HAIRLINE = 'rgba(255,255,255,0.15)'
const RULE = 'rgba(201,162,39,0.25)'
const STICKY_TOP = FRAME.top + FRAME.subBar + 32

const CONTAINER = 'mx-auto w-full max-w-6xl px-8 lg:px-20'

export interface BannerProps {
  eyebrow: string
  title: string
  lede?: ReactNode
  /** Small label above the eyebrow (document family, e.g. "How To"). */
  meta?: string
  /** Availability label (burnt orange). */
  status?: string
  actions?: ReactNode
}

export function PageBanner({ size, eyebrow, title, lede, meta, status, actions }: BannerProps & { size: 'section' | 'sub' }) {
  return (
    <header
      className={`flex items-center justify-center text-center border-b ${size === 'section' ? 'min-h-[60vh]' : 'min-h-[35vh]'}`}
      style={{
        borderColor: HAIRLINE,
        background: 'radial-gradient(circle at 50% 45%, rgba(138,112,32,0.12), transparent 62%)',
      }}
    >
      <div className={`${CONTAINER} py-16`}>
        {meta && <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-4">{meta}</p>}
        <p className="text-[13px] uppercase tracking-[0.2em] mb-5" style={{ color: GOLD }}>
          {eyebrow}
        </p>
        <h1 className="mx-auto max-w-4xl uppercase font-light leading-[1.08] text-white text-[clamp(2.25rem,4.5vw,3.5rem)]">
          {title}
        </h1>
        {status && (
          <p className="text-[12px] uppercase tracking-[0.15em] mt-5" style={{ color: ORANGE }}>
            {status}
          </p>
        )}
        {lede && (
          <div className="mx-auto mt-6 max-w-2xl text-lg font-normal text-white/70 leading-relaxed space-y-4">{lede}</div>
        )}
        {actions && <div className="mt-10 flex flex-wrap justify-center gap-4">{actions}</div>}
      </div>
    </header>
  )
}

function Shell({ children }: { children: ReactNode }) {
  return <main className="bg-[#050505] text-white font-montserrat min-h-full">{children}</main>
}

/** T1 — section landing page. Children are stacked `<Block>`s in one centred column. */
export function SectionHome({ children, ...banner }: BannerProps & { children: ReactNode }) {
  return (
    <Shell>
      <PageBanner size="section" {...banner} />
      <div className={`${CONTAINER} pb-24`}>
        <div className="mx-auto max-w-3xl">{children}</div>
      </div>
    </Shell>
  )
}

/** One-column block for T1 pages. */
export function Block({ heading, children }: { heading?: string; children: ReactNode }) {
  return (
    <section className="pt-16">
      {heading && <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-6 text-white">{heading}</h2>}
      <div className="text-base font-normal text-white/70 leading-relaxed space-y-4">{children}</div>
    </section>
  )
}

/** T2 — sub-section page. Children are `<Row>`s (label | content) or `<Wide>` blocks. */
export function SubSection({ children, ...banner }: BannerProps & { children: ReactNode }) {
  return (
    <Shell>
      <PageBanner size="sub" {...banner} />
      <div className={`${CONTAINER} pt-4 pb-24`}>{children}</div>
    </Shell>
  )
}

/** Two-column row for T2 pages: sticky section label left, content right. */
export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-4 border-t py-12 first:border-t-0" style={{ borderColor: RULE }}>
      <div className="md:col-span-4">
        <h2 className="md:sticky text-sm font-light uppercase tracking-[0.2em] text-white" style={{ top: STICKY_TOP }}>
          {label}
        </h2>
      </div>
      <div className="md:col-span-8 text-base font-normal text-white/70 leading-relaxed space-y-4">{children}</div>
    </section>
  )
}

/** Full-width block inside a T2 page (tables, exhibits, widgets). */
export function Wide({ heading, children }: { heading?: string; children: ReactNode }) {
  return (
    <section className="border-t py-12" style={{ borderColor: RULE }}>
      {heading && <h2 className="text-sm font-light uppercase tracking-[0.2em] mb-8 text-white">{heading}</h2>}
      {children}
    </section>
  )
}

/** T3 — information/document page. */
export function InfoPage({
  eyebrow,
  title,
  lede,
  rail,
  children,
}: {
  eyebrow?: string
  title?: string
  lede?: ReactNode
  rail?: ReactNode
  children: ReactNode
}) {
  return (
    <Shell>
      <div className={`${CONTAINER} pt-24 pb-24`}>
        {(eyebrow || title) && (
          <header className="max-w-3xl mb-12">
            {eyebrow && (
              <p className="text-[13px] uppercase tracking-[0.2em] mb-5" style={{ color: GOLD }}>
                {eyebrow}
              </p>
            )}
            {title && (
              <h1 className="uppercase font-light leading-[1.1] text-white text-[clamp(2rem,3.6vw,2.75rem)]">{title}</h1>
            )}
            {lede && <div className="mt-6 text-lg font-normal text-white/70 leading-relaxed">{lede}</div>}
          </header>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12">
          <div className={rail ? 'lg:col-span-8' : 'lg:col-span-9'}>{children}</div>
          {rail && (
            <aside className="lg:col-span-4 border-l pl-8 hidden lg:block" style={{ borderColor: HAIRLINE }}>
              <div className="lg:sticky" style={{ top: STICKY_TOP }}>{rail}</div>
            </aside>
          )}
        </div>
      </div>
    </Shell>
  )
}
