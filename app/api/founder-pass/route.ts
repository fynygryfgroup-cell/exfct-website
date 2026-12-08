import { forwardToN8n, hasRequiredLeadFields, type LeadBody } from "@/lib/provisioning"
import { founderEligibility } from "@/lib/founders-pass"

// Same-origin Founder's Pass application capture. Submissions are forwarded to
// n8n server-side; eligibility is re-checked here, not only in the browser.
export const runtime = "edge"

export async function POST(request: Request) {
  let body: LeadBody
  try {
    body = (await request.json()) as LeadBody
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  if (!hasRequiredLeadFields(body) || body.addendumAccepted !== true) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 })
  }

  const eligibility = founderEligibility({
    incorporatedOn: String(body.incorporatedOn ?? ""),
    funding: String(body.funding ?? ""),
    arr: String(body.arr ?? ""),
  })
  if (!eligibility.ok) {
    return Response.json({ ok: false, error: "not_eligible", reason: eligibility.reason, route: "/plans?tier=emergent" }, { status: 422 })
  }

  const relay = await forwardToN8n("founder-pass", {
    plan_code: "founders-pass",
    ...body,
    timestamp: new Date().toISOString(),
  })

  return Response.json({ ok: true, captured: relay.ok })
}
