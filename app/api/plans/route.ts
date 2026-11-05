import { RECORD_PLUS_TIERS, RECORD_TIERS, planCode, type RecordTier } from "@/lib/plans"

// Public plan catalogue for other RTFCT surfaces (Connect's plan picker), so
// lib/plans.ts stays the only price list outside Lago.
export const runtime = "edge"

const toPlan = (t: RecordTier) => ({
  base: t.base,
  name: t.name,
  fit: t.fit,
  clearance: t.interceptor,
  yearly: { code: planCode(t.base, "yearly"), amount: t.yearly },
  monthly: { code: planCode(t.base, "monthly"), amount: t.monthly },
})

export function GET() {
  return Response.json(
    {
      currency: "USD",
      record: RECORD_TIERS.map(toPlan),
      clearance: RECORD_PLUS_TIERS.map(toPlan),
    },
    { headers: { "Cache-Control": "public, max-age=300" } }
  )
}
