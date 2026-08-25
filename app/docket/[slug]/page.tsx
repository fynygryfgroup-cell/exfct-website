import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate, getDocketEntries, getDocketEntry } from '@/lib/content'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams(): { slug: string }[] {
  return getDocketEntries().map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = getDocketEntry(slug)
  if (!entry) return { title: 'Docket — RTFCT' }
  return {
    title: `${entry.title} — RTFCT Docket`,
    description: entry.summary,
  }
}

export default async function DocketPostPage({ params }: PageProps) {
  const { slug } = await params
  const entry = getDocketEntry(slug)
  if (!entry) notFound()

  const next = entry.nextSlug ? getDocketEntry(entry.nextSlug) : undefined

  return (
    <main className="rft-brief">
      <article className="rft-docket">
        <header>
          <div className="rft-docket-meta">
            <span className="rft-brief-label">{entry.category}</span>
            <span className="rft-docket-number">Docket No. {entry.docketNumber}</span>
            <span className="rft-docket-date">{formatDate(entry.docketDate)}</span>
          </div>
          <h1>{entry.headline}</h1>
          {entry.enforcementBody ? (
            <p className="rft-docket-enforcement">{entry.enforcementBody}</p>
          ) : null}
        </header>

        <div
          className="rft-docket-body rft-brief-body"
          dangerouslySetInnerHTML={{ __html: entry.html }}
        />

        <footer className="rft-docket-footer">
          <div className="rft-docket-evidence">
            <h2>About the Docket</h2>
            <p>
              The RTFCT Docket is a series of Statutory Autopsies — deep-dive analyses of actual AI
              enforcement actions, with primary-source citations, architectural implications, and
              actionable next steps. Each post examines what went wrong, what the regulator actually
              asked, and what the evidence should have shown.
            </p>
            <p>
              <strong>Classification:</strong> Primary-Source Verified | Citation Standard: Bluebook
              / OSCOLA | Evidence Standard: FRE 902(13)-(14)
            </p>
          </div>

          {entry.nextTitle ? (
            <div className="rft-brief-body">
              <h2>Next Docket</h2>
              {next ? (
                <p>
                  <Link href={`/docket/${next.slug}`}>{entry.nextTitle}</Link>
                </p>
              ) : (
                <p>{entry.nextTitle} — forthcoming.</p>
              )}
            </div>
          ) : null}

          <p className="rft-brief-source">
            <Link href="/docket">Back to the Docket index</Link>
          </p>
        </footer>
      </article>

      <p className="rft-brief-classification">
        Document Classification: RTFCT Docket | Statutory Autopsy | Primary-Source Verified | Last
        Updated: {formatDate(entry.docketDate)}
      </p>
    </main>
  )
}
