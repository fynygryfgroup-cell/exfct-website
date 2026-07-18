import { buildSamplePdf } from '@/lib/samplePdf'

// Cloudflare Pages (next-on-pages) requires non-static routes to run on the Edge
// runtime. pdf-lib is pure JS and edge-compatible.
export const runtime = 'edge'

// HOW TO → Sample SLA: a generated PDF download (pdf-lib, not Playwright).
export async function GET() {
  const bytes = await buildSamplePdf({
    docTitle: 'Service Level Agreement (Sample)',
    subtitle: 'CIVITAS LLC · Sample SLA · Illustrative excerpt',
    sections: [
      {
        heading: 'Availability',
        paragraphs: [
          'Target monthly uptime for the RTFCT evidence substrate and VLT recording services. Specific percentages, measurement windows, and exclusions are defined in the executed SLA.',
        ],
      },
      {
        heading: 'Support Response',
        paragraphs: [
          'Target response times by severity tier (Critical, High, Standard) and by subscription tier, with defined escalation paths and coverage hours.',
        ],
      },
      {
        heading: 'Service Credits',
        paragraphs: [
          'Remedies where availability or response targets are not met, including the credit schedule and the process for requesting credits.',
        ],
      },
      {
        heading: 'Exclusions',
        paragraphs: [
          'Scheduled maintenance, force majeure, and customer-caused conditions excluded from SLA measurement.',
        ],
      },
      {
        heading: 'Notice',
        paragraphs: [
          'This is a sample for illustration and is not a binding agreement. Refer to the current Service Level Agreement for contractual terms.',
        ],
      },
    ],
  })

  return new Response(new Uint8Array(bytes), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="RTFCT-Sample-SLA.pdf"',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
