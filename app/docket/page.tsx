import type { Metadata } from 'next'
import Link from 'next/link'
import { formatDate, getDocketEntries } from '@/lib/content'

export const metadata: Metadata = {
  title: 'The Docket — RTFCT',
  description:
    'Statutory Autopsies: primary-source analyses of actual AI enforcement actions, what the regulator asked, and what the evidence should have shown.',
}

export default function DocketIndexPage() {
  const entries = getDocketEntries()

  return (
    <main className="rft-brief">
      <header className="rft-brief-hero">
        <div className="rft-brief-hero-inner">
          <p className="rft-brief-label">STATUTORY AUTOPSY</p>
          <h1>The Docket</h1>
          <p className="rft-brief-subtitle">
            What the regulator asked, and what the evidence should have shown
          </p>
          <div className="rft-brief-divider" aria-hidden="true" />
          <p className="rft-brief-hero-body">
            Each entry is a deep-dive analysis of an actual AI enforcement action, with
            primary-source citations, the architectural failure that produced it, and the log
            structure that would have answered the examiner.
          </p>
        </div>
      </header>

      <section className="rft-brief-section rft-brief-section--lift">
        <div className="rft-brief-inner rft-brief-inner--narrow">
          {entries.map((entry) => (
            <article key={entry.slug} className="rft-brief-card">
              <p className="rft-brief-card-num" aria-hidden="true">
                {entry.docketNumber.split('-')[1] ?? entry.docketNumber}
              </p>
              <div>
                <div className="rft-docket-meta">
                  <span className="rft-docket-number">Docket No. {entry.docketNumber}</span>
                  <span className="rft-docket-date">{formatDate(entry.docketDate)}</span>
                </div>
                <h3>
                  <Link href={`/docket/${entry.slug}`}>{entry.headline}</Link>
                </h3>
                <p>{entry.summary}</p>
                <p className="rft-brief-source">
                  <Link href={`/docket/${entry.slug}`}>Read the autopsy</Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rft-brief-section rft-brief-cta">
        <div className="rft-brief-inner">
          <h2>Evidence Docket</h2>
          <p>
            The Docket analyses the enforcement record. The Evidence Docket holds the artifacts: the
            ledger specification, the retention anchor, and the sample contractual record.
          </p>
          <Link href="/evidence-docket" className="rft-brief-cta-btn">
            Open the Evidence Docket
          </Link>
        </div>
      </section>
    </main>
  )
}
