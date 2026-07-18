import { buildSamplePdf } from '@/lib/samplePdf'

// Cloudflare Pages (next-on-pages) requires non-static routes to run on the Edge
// runtime. pdf-lib is pure JS and edge-compatible.
export const runtime = 'edge'

// HOW TO → Sample MSA: a generated PDF download (pdf-lib, not Playwright).
export async function GET() {
  const bytes = await buildSamplePdf({
    docTitle: 'Master Services Agreement (Sample)',
    subtitle: 'CIVITAS LLC · Sample MSA · Illustrative excerpt',
    sections: [
      {
        heading: 'Services',
        paragraphs: [
          'CIVITAS LLC (doing business as RTFCT) provides the RTFCT structural compliance substrate, including inference-time enforcement (the Interceptor) and the Verified Ledger Technology (VLT) evidence ledger, as further described in an applicable Order.',
        ],
      },
      {
        heading: 'Evidence & Retention',
        paragraphs: [
          'RTFCT records court-ready, cryptographically-signed artifacts of AI interactions and retains them for a minimum of 1,095 days, in the Customer\u2019s dedicated single-tenant vault.',
        ],
      },
      {
        heading: 'Data Ownership',
        paragraphs: [
          'Customer retains all right, title, and interest in Customer Data and the evidentiary records generated on its behalf. RTFCT processes such data solely to provide the Services.',
        ],
      },
      {
        heading: 'Term & Termination',
        paragraphs: [
          'This sample reflects the intended structure only. Effective dates, fees, and remedies are defined in the executed agreement.',
        ],
      },
      {
        heading: 'Notice',
        paragraphs: [
          'This is a sample for illustration and is not a binding agreement. Refer to the current Master Services Agreement for contractual terms.',
        ],
      },
    ],
  })

  return new Response(new Uint8Array(bytes), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="RTFCT-Sample-MSA.pdf"',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
