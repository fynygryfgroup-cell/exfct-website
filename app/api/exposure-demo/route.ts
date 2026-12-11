// Same-origin proxy for the /exposure prompt test. The demo key stays server-side;
// the Clearance judges the text as blocking mode would and stores nothing.
export const runtime = "edge"

const DEFAULT_URL = "https://rtfct-interceptor.civitasvault.workers.dev"
const JURISDICTIONS = new Set(["EU", "UK", "US", "US-CA"])

export async function POST(request: Request) {
  const key = process.env.RTFCT_DEMO_KEY
  if (!key) return Response.json({ ok: false, error: "demo_unavailable" }, { status: 503 })
  let body: { text?: unknown; jurisdiction?: unknown; phase?: unknown }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }
  if (typeof body.text !== "string" || !body.text.trim() || body.text.length > 2000) {
    return Response.json({ ok: false, error: "text_1_to_2000_chars" }, { status: 400 })
  }
  const jurisdiction = typeof body.jurisdiction === "string" && JURISDICTIONS.has(body.jurisdiction) ? body.jurisdiction : "EU"
  const res = await fetch(`${process.env.RTFCT_INTERCEPTOR_URL || DEFAULT_URL}/v1/rtfct/demo`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${key}`,
      "content-type": "application/json",
      "x-rtfct-client": request.headers.get("cf-connecting-ip") ?? "anon",
    },
    body: JSON.stringify({ text: body.text, phase: body.phase === "post" ? "post" : "pre", context: { jurisdiction } }),
  }).catch(() => null)
  if (!res) return Response.json({ ok: false, error: "interceptor_unreachable" }, { status: 502 })
  const data = await res.json().catch(() => ({}))
  return Response.json(res.ok ? { ok: true, ...data } : { ok: false, status: res.status }, {
    status: res.ok ? 200 : res.status === 429 ? 429 : 502,
    headers: { "cache-control": "no-store" },
  })
}
