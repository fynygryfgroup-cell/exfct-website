import { forwardToN8n, type LeadBody } from "@/lib/provisioning"

// Same-origin acceptance endpoint (RFT-159). The agreement text itself is not
// published: no surface serves it, so this records acceptance only.
export const runtime = "edge"

// POST → record agreement acceptance for a commit and hand it to provisioning.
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
