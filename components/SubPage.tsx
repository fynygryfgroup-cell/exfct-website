// Shared scaffold for the RTFCT sub-pages (real dedicated routes, no anchors).
// Renders inside the universal frame; Prague/Void palette, Montserrat only.

import type { ReactNode } from 'react'

export interface SubPageSection {
  heading: string
  body: ReactNode
}

export interface SubPageProps {
  kicker: string
  title: string
  intro: ReactNode
  sections?: SubPageSection[]
  /** Optional highlighted callout rendered after the header. */
  callout?: ReactNode
  /** Optional trailing content rendered after the sections grid. */
  children?: ReactNode
}

export default function SubPage({ kicker, title, intro, sections = [], callout, children }: SubPageProps) {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif] min-h-full">
      <section className="px-8 lg:px-20 pt-16 pb-12 max-w-5xl">
        <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-6">{kicker}</p>
        <h1 className="uppercase font-light leading-[1.08] mb-6 text-[clamp(2rem,4.5vw,3.5rem)]">
          {title}
        </h1>
        <div className="text-lg font-normal text-white/70 max-w-3xl leading-relaxed">{intro}</div>
      </section>

      {callout && (
        <section className="px-8 lg:px-20 pb-12 max-w-5xl">
          {callout}
        </section>
      )}

      {sections.length > 0 && (
        <section className="px-8 lg:px-20 pb-24">
          <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {sections.map((s) => (
              <div key={s.heading} className="border-t pt-6" style={{ borderColor: 'rgba(201,162,39,0.35)' }}>
                <h2 className="text-lg font-light uppercase mb-4 text-[#C9A227] leading-snug">{s.heading}</h2>
                <div className="text-sm font-normal text-white/70 leading-relaxed">{s.body}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {children}
    </main>
  )
}
