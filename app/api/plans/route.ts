import { RECORD_PLUS_TIERS, RECORD_TIERS, TRIBUNAL_ADDON, planCode, tribunalPrice, type RecordTier } from "@/lib/plans"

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

// Add-ons are sold with an `eligible` base plan on the same interval and come
// with `included` ones; listed only once priced.
function tribunal() {
  const yearly = tribunalPrice("yearly")
  const monthly = tribunalPrice("monthly")
  if (!yearly || !monthly) return []
  return [
    {
      base: TRIBUNAL_ADDON.base,
      name: TRIBUNAL_ADDON.name,
      fit: TRIBUNAL_ADDON.fit,
      yearly,
      monthly,
      eligible: TRIBUNAL_ADDON.eligible,
      included: TRIBUNAL_ADDON.included,
    },
  ]
}

export function GET() {
  return Response.json(
    {
      currency: "USD",
      record: RECORD_TIERS.map(toPlan),
      clearance: RECORD_PLUS_TIERS.map(toPlan),
      addons: tribunal(),
    },
    { headers: { "Cache-Control": "public, max-age=300" } }
  )
}
