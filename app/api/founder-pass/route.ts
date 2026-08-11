import { forwardToN8n, hasRequiredLeadFields, type LeadBody } from "@/lib/provisioning"

// Same-origin Founder Pass lead capture (RFT-159). This is the only lead-capture
// path on the site, so submissions are forwarded to n8n server-side to avoid the
// previous client-only NEXT_PUBLIC webhook silently dropping leads.
export const runtime = "edge"

export async function POST(request: Request) {
  let body: LeadBody
  try {
    body = (await request.json()) as LeadBody
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  if (!hasRequiredLeadFields(body)) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 })
  }

  const relay = await forwardToN8n("founder-pass", {
    plan_code: "founder_pass_monthly",
    deferred_plan_code: "interceptor_founder",
    ...body,
    timestamp: new Date().toISOString(),
  })

  return Response.json({ ok: true, captured: relay.ok })
}
