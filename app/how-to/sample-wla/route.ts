import { buildSamplePdf } from '@/lib/samplePdf'

// Cloudflare Pages (next-on-pages) requires non-static routes to run on the Edge
// runtime. pdf-lib is pure JS and edge-compatible.
export const runtime = 'edge'

// HOW TO → Sample WLA: a generated PDF download (pdf-lib, not Playwright).
export async function GET() {
  const bytes = await buildSamplePdf({
    docTitle: 'White Label Agreement (Sample)',
    subtitle: 'CIVITAS LLC · Sample WLA · Illustrative excerpt',
    sections: [
      {
        heading: 'Appointment',
        paragraphs: [
          'CIVITAS LLC (doing business as RTFCT) appoints Partner as a non-exclusive distributor of the RTFCT substrate under Partner\u2019s own brand, on the terms of an applicable Order.',
        ],
      },
      {
        heading: 'Brand & Co-Brand Lock',
        paragraphs: [
          'Partner applies its logo, domain, and palette to all client-facing surfaces. The "Powered by RTFCT" verification mark is rendered on all exports and interfaces and may not be removed or obscured.',
        ],
      },
      {
        heading: 'Custody of the Artifact',
        paragraphs: [
          'The rtfct (Machine-Readable Artifact) never leaves the CIVITAS vault perimeter. CIVITAS retains exclusive custody of the interception engine, rtfct generation, and VLT filing layer; Partner retains the client relationship, retail pricing, and front-end experience.',
        ],
      },
      {
        heading: 'Wholesale Economics',
        paragraphs: [
          'Partner is invoiced at wholesale interaction rates and sets its own retail pricing. Sub-account provisioning, usage tracking, and billing oversight are performed through the partner administration tools.',
        ],
      },
      {
        heading: 'Term & Termination',
        paragraphs: [
          'Term, renewal, and termination rights, together with the wind-down obligations governing client migration and continued evidentiary access, are defined in the executed agreement.',
        ],
      },
      {
        heading: 'Notice',
        paragraphs: [
          'This is a sample for illustration and is not a binding agreement. Refer to the current White Label Agreement for contractual terms.',
        ],
      },
    ],
  })

  return new Response(new Uint8Array(bytes), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="RTFCT-Sample-WLA.pdf"',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
