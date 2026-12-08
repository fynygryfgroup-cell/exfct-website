import { forwardToN8n } from "@/lib/provisioning"

// Same-origin proxy for the marketing forms (RFT-95). The n8n Factory Relay is
// reachable over plain HTTP, so the browser cannot POST to it directly from the
// HTTPS site (mixed-content) and the strict CSP `connect-src 'self'` blocks the
// cross-origin request anyway. This route accepts a same-origin POST and
// forwards it to n8n server-side, keeping the webhook URL out of the client
// bundle. The relay base is resolved from `N8N_WEBHOOK_URL` /
// `NEXT_PUBLIC_N8N_WEBHOOK_URL` (see lib/provisioning.resolveWebhookBase).
export const runtime = "edge"

// Allowlist so the route cannot be abused as an open relay to arbitrary n8n
// paths. /contact, /partners, and SupportFooter use exfct-contact; the /plans
// Tribunal pilot form uses rtfct-tribunal-pilot; /early-access uses
// rtfct-early-access.
const ALLOWED_PATHS = new Set(["exfct-contact", "rtfct-tribunal-pilot", "rtfct-early-access"])
const DEFAULT_PATH = "exfct-contact"

const ROUTING_DESKS: Record<string, string> = {
  "enterprise-sovereign-licensing": "sales@exfct.com",
  "partner-inquiry": "partners@exfct.com",
  "security-legal-subpoena": "legal@exfct.com",
  "general-inquiry": "info@exfct.com",
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const rawPath = typeof body.path === "string" ? body.path : DEFAULT_PATH
  const path = rawPath.replace(/^\/+/, "")
  if (!ALLOWED_PATHS.has(path)) {
    return Response.json({ ok: false, error: "unknown_path" }, { status: 400 })
  }

  const { path: _ignored, ...payload } = body
  const routingKey = typeof payload.routing === "string" ? payload.routing : ""
  const mappedDesk = ROUTING_DESKS[routingKey]

  const relay = await forwardToN8n(path, {
    timestamp: new Date().toISOString(),
    ...payload,
    ...(mappedDesk ? { desk: mappedDesk } : {}),
  })

  // Surface a non-2xx to the client so it can show the fallback UX.
  return Response.json(
    { ok: relay.ok, status: relay.status },
    { status: relay.ok ? 200 : 502 },
  )
}
