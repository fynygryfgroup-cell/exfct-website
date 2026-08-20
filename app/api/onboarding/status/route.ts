import { connectFetch, onboardingConfig } from "@/lib/onboarding"

// Same-origin status proxy for /commit/processing. The browser cannot reach
// Connect directly (CSP `connect-src 'self'`) and must never see the bearer
// token, so the poll is relayed server-side and the response is passed through
// unchanged — the page renders whatever state Connect actually reports.
export const runtime = "edge"

export async function GET(request: Request) {
  const dealId = new URL(request.url).searchParams.get("dealId")?.trim() ?? ""
  if (!dealId) return Response.json({ ok: false, error: "missing_deal_id" }, { status: 400 })

  const cfg = onboardingConfig()
  if (!cfg) return Response.json({ ok: false, error: "onboarding_not_configured" }, { status: 501 })

  let res: Response
  try {
    res = await connectFetch(cfg, `/api/onboarding/status?dealId=${encodeURIComponent(dealId)}`)
  } catch {
    return Response.json({ ok: false, error: "onboarding_unreachable" }, { status: 502 })
  }

  const payload = await res.json().catch(() => null)
  if (!res.ok || !payload) {
    return Response.json({ ok: false, error: "status_unavailable" }, { status: res.status || 502 })
  }
  return Response.json(payload, { status: 200 })
}
