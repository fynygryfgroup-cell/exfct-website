// Shared scaffold for the EXFCT sub-pages (real dedicated routes, no anchors).
// Renders inside the universal frame; Prague/Void palette, Montserrat only.

import type { ReactNode } from 'react'
import { Row, SubSection, Wide } from '@/components/templates'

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
    <SubSection eyebrow={kicker} title={title}>
      <Row label="Overview">{intro}</Row>
      {callout && <Wide>{callout}</Wide>}
      {sections.map((s) => (
        <Row key={s.heading} label={s.heading}>
          {s.body}
        </Row>
      ))}
      {children}
    </SubSection>
  )
}
