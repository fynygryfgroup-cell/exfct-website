import { forwardToN8n, MSA, type LeadBody } from "@/lib/provisioning"

// Same-origin MSA endpoint (RFT-159). Previously 404 — the checkout funnel
// expects to fetch the MSA and record acceptance same-origin.
export const runtime = "edge"

// GET → return the Master Services Agreement content as JSON.
export async function GET() {
  return Response.json({ ok: true, msa: MSA })
}

// POST → record MSA acceptance for a commit and hand it to provisioning.
export async function POST(request: Request) {
  let body: LeadBody
  try {
    body = (await request.json()) as LeadBody
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const acknowledgedAt = new Date().toISOString()
  const relay = await forwardToN8n("connect-msa", { ...body, acknowledgedAt })

  return Response.json({ ok: true, acknowledgedAt, forwarded: relay.ok })
}
