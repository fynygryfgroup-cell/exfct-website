import { forwardToN8n, hasRequiredLeadFields, type LeadBody } from "@/lib/provisioning"
import { createLagoSubscription } from "@/lib/lago"

// Same-origin checkout endpoint for the /commit funnel (RFT-159).
// Runs as a Cloudflare Pages Function (edge runtime, next-on-pages).
export const runtime = "edge"

export async function POST(request: Request) {
  let body: LeadBody
  try {
    body = (await request.json()) as LeadBody
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const planCode = typeof body.plan_code === "string" ? body.plan_code : ""
  if (!planCode || !hasRequiredLeadFields(body)) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 })
  }

  const externalId = crypto.randomUUID()
  const timestamp = new Date().toISOString()

  // Trigger the n8n provisioning workflow (tenant + invoice + email).
  const relay = await forwardToN8n("rtfct-commit", {
    ...body,
    external_id: externalId,
    timestamp,
  })

  // Optionally register the subscription directly in Lago when configured.
  const lago = await createLagoSubscription(planCode, {
    externalId,
    name: `${body.firstName as string} ${body.lastName as string}`.trim(),
    email: body.email as string,
  })

  return Response.json({
    ok: true,
    externalId,
    provisioning: relay.ok,
    lago,
  })
}
