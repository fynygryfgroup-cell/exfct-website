import {
  BUILDER_PLAN,
  CLEARANCE_ADDON,
  MODULE_ADDONS,
  PRICING_SCHEDULE_VERSION,
  RECORD_PLUS_TIERS,
  RECORD_TIERS,
  SANDBOX_PLAN,
  TRIBUNAL_ADDON,
  USAGE_TERMS,
  planCode,
  yearlyOf,
  type RecordTier,
} from "@/lib/plans"

// Public plan catalogue for other EXFCT surfaces (Connect's order page, the
// Stripe sync), so lib/plans.ts stays the only price list.
export const runtime = "edge"

const priced = (base: string, monthly: number, yearly = yearlyOf(monthly)) => ({
  yearly: { code: planCode(base, "yearly"), amount: yearly },
  monthly: { code: planCode(base, "monthly"), amount: monthly },
})

const toPlan = (t: RecordTier) => ({
  base: t.base,
  name: t.name,
  fit: t.fit,
  clearance: t.interceptor,
  ...priced(t.base, t.monthly, t.yearly),
  quotas: {
    recordRequests: t.includedRequests,
    tokens: t.includedTokens,
    registryChecks: t.includedRegistryChecks,
    recordOveragePer1k: t.overagePer1k,
    tokenOveragePer1m: t.tokenOveragePer1m,
  },
})

// Add-ons are sold with an `eligible` base plan on the same interval; `included`
// plans get them at no charge. Tribunal is one SKU per eligible tier.
const tribunal = () =>
  Object.entries(TRIBUNAL_ADDON.codeByBase).map(([root, sku]) => ({
    base: sku,
    name: `${TRIBUNAL_ADDON.name} ${TRIBUNAL_ADDON.layerByBase[root]}`,
    fit: TRIBUNAL_ADDON.fit,
    ...priced(sku, TRIBUNAL_ADDON.monthlyByBase[root]),
    eligible: TRIBUNAL_ADDON.eligible.filter((b) => b.replace(/-plus$/, "") === root),
    included: TRIBUNAL_ADDON.included,
  }))

const modules = () =>
  MODULE_ADDONS.map((m) => ({
    base: m.base,
    name: m.name,
    fit: m.fit,
    ...priced(m.base, m.monthly, m.yearly),
    eligible: m.eligible,
    included: m.included,
  }))

export function GET() {
  return Response.json(
    {
      currency: "USD",
      record: RECORD_TIERS.map(toPlan),
      clearance: RECORD_PLUS_TIERS.map(toPlan),
      clearanceAddon: { name: CLEARANCE_ADDON.name, fit: CLEARANCE_ADDON.fit, monthlyByBase: CLEARANCE_ADDON.monthlyByBase },
      addons: [...tribunal(), ...modules()],
      builder: { ...BUILDER_PLAN, ...priced(BUILDER_PLAN.base, BUILDER_PLAN.monthly, BUILDER_PLAN.yearly) },
      sandbox: SANDBOX_PLAN,
      usage: USAGE_TERMS,
      scheduleVersion: PRICING_SCHEDULE_VERSION,
    },
    { headers: { "Cache-Control": "public, max-age=300" } }
  )
}
