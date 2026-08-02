// Canonical RTFCT plan data (spec §III / §XI). The frontend must reference
// these exact Lago plan codes when calling checkout / provisioning APIs.

export type BillingInterval = 'monthly' | 'yearly'

// localStorage keys (spec §XIII.7).
export const LS_SELECTED_PLAN = 'rtfct_selected_plan'
export const LS_BILLING_INTERVAL = 'rtfct_billing_interval'
export const LS_BILLING_PREFERENCE = 'rtfct_billing_preference'
export const LS_PARTNER_REF = 'rtfct_partner_ref'
/** Provisioned tenant ID, written by the portal once an operator is signed in. */
export const LS_TENANT_ID = 'rtfct_tenant_id'

export interface RecordTier {
  /** Base code without interval suffix, e.g. `community_s`. */
  base: string
  name: string
  monthly: number
  yearly: number
  records: string
  systems: string
  seats: string
  highlighted?: boolean
}

// ZONE A — RECORD (available now). Core rtfct + VLT.
// Seven monthly tiers, locked August 2, 2026. Annual is monthly x 12 x 0.83.
export const RECORD_TIERS: RecordTier[] = [
  { base: 'community_s', name: 'Community S', monthly: 2000, yearly: 19920, records: '200K', systems: '1', seats: '5' },
  { base: 'community_m', name: 'Community M', monthly: 4000, yearly: 39840, records: '500K', systems: '3', seats: '10' },
  { base: 'community_l', name: 'Community L', monthly: 6000, yearly: 59760, records: '750K', systems: '5', seats: '20' },
  { base: 'forensic', name: 'Forensic', monthly: 8000, yearly: 79680, records: '500K', systems: '5', seats: '75' },
  { base: 'fortress', name: 'Fortress', monthly: 12500, yearly: 124500, records: '500K', systems: '5', seats: '75' },
  { base: 'dedicated', name: 'Dedicated', monthly: 18000, yearly: 179280, records: 'Unlimited', systems: '10', seats: '100' },
  { base: 'sovereign_vault', name: 'Sovereign Vault', monthly: 25000, yearly: 249000, records: 'Unlimited', systems: 'Unlimited', seats: 'Unlimited', highlighted: true },
]

// Positioning copy per record tier, shared by every pricing surface.
export const TIER_DESCRIPTIONS: Record<string, string> = {
  community_s: 'Entry-level structural coverage for teams beginning their AI governance journey.',
  community_m: 'Mid-tier coverage infrastructure for growing AI deployments.',
  community_l: 'Full-scale community coverage for organizations with significant AI footprint.',
  forensic: 'Enhanced evidentiary capabilities with court-ready forensic artifact generation.',
  fortress: 'Hardened isolation with custom retention and support commitments.',
  dedicated: 'Dedicated single-tenant nodes with unlimited record capacity.',
  sovereign_vault: 'Sovereign infrastructure with full residency control and Sub-Vault licensing.',
}

// ZONE A+ — WHITE LABEL (partner firm-as-client). Minimum yearly commitment.
// Partners resell with their own markup; downstream economics are not RTFCT's concern.
export interface WhiteLabelTier {
  base: string
  name: string
  yearly: number
  records: string
  systems: string
  seats: string
}
export const WHITE_LABEL_TIER: WhiteLabelTier = {
  base: 'sovereign_white_label',
  name: 'Sovereign White Label',
  yearly: 200000,
  records: 'Unlimited',
  systems: 'Unlimited',
  seats: 'Unlimited',
}

// ZONE B — INTERCEPTOR. Future state: reservations only, at $0. Interceptor
// carries no published pricing on any current surface — figures land at GA.
export interface InterceptorTier {
  code: string
  name: string
}
export const INTERCEPTOR_TIERS: InterceptorTier[] = [
  { code: 'interceptor_preorder_community_s', name: 'Community S' },
  { code: 'interceptor_preorder_community_m', name: 'Community M' },
  { code: 'interceptor_preorder_community_l', name: 'Community L' },
  { code: 'interceptor_preorder_forensic', name: 'Forensic' },
  { code: 'interceptor_preorder_fortress', name: 'Fortress' },
  { code: 'interceptor_preorder_dedicated', name: 'Dedicated' },
  { code: 'interceptor_preorder_sovereign_vault', name: 'Sovereign Vault' },
]

// ZONE C — BOUNDARY (future). Waitlist only — no Lago plan.
export interface BoundaryTier {
  name: string
  base: string
  perDevice: string
}
export const BOUNDARY_TIERS: BoundaryTier[] = [
  { name: 'Community S', base: '$800/mo', perDevice: '$200/mo' },
  { name: 'Community M', base: '$1,600/mo', perDevice: '$300/mo' },
  { name: 'Community L', base: '$2,400/mo', perDevice: '$400/mo' },
  { name: 'Forensic', base: '$3,500/mo', perDevice: '$600/mo' },
  { name: 'Fortress', base: '$4,200/mo', perDevice: '$700/mo' },
  { name: 'Dedicated', base: '$5,000/mo', perDevice: '$800/mo' },
  { name: 'Sovereign Vault', base: '$7,500/mo', perDevice: '$1,200/mo' },
]

export const planCode = (base: string, interval: BillingInterval) => `${base}_${interval}`

// Valid /commit plan codes (spec §II State Rules / §XIII.6).
export const VALID_COMMIT_CODES = new Set<string>(
  RECORD_TIERS.flatMap((t) => [planCode(t.base, 'monthly'), planCode(t.base, 'yearly')])
    .concat([planCode(WHITE_LABEL_TIER.base, 'yearly')])
)

export interface ResolvedPlan {
  code: string
  base: string
  name: string
  interval: BillingInterval
  amount: number
  records: string
}

export function resolvePlan(code: string | null | undefined): ResolvedPlan | null {
  if (!code || !VALID_COMMIT_CODES.has(code)) return null
  const interval: BillingInterval = code.endsWith('_yearly') ? 'yearly' : 'monthly'
  const base = code.replace(/_(monthly|yearly)$/, '')
  const tier = RECORD_TIERS.find((t) => t.base === base)
  if (tier) {
    return {
      code,
      base,
      name: tier.name,
      interval,
      amount: interval === 'yearly' ? tier.yearly : tier.monthly,
      records: tier.records,
    }
  }
  if (base === WHITE_LABEL_TIER.base && interval === 'yearly') {
    return {
      code,
      base,
      name: WHITE_LABEL_TIER.name,
      interval,
      amount: WHITE_LABEL_TIER.yearly,
      records: WHITE_LABEL_TIER.records,
    }
  }
  return null
}

export const formatUSD = (n: number) => `$${n.toLocaleString('en-US')}`

// Yearly-vs-monthly discount math (spec §III pricing). The `yearly` figure is the
// discounted annual commitment; monthly billed 12× is the un-discounted baseline.
export interface YearlyDiscount {
  /** Effective per-month cost when billed yearly (yearly / 12). */
  monthlyEquivalent: number
  /** Total charged once per year. */
  yearlyTotal: number
  /** What 12 months at the monthly rate would cost (the baseline). */
  monthlyAnnualized: number
  /** Absolute dollars saved by choosing yearly over monthly. */
  savings: number
  /** Savings as a whole-number percentage of the monthly baseline. */
  savingsPct: number
}

export function yearlyDiscount(tier: { monthly: number; yearly: number }): YearlyDiscount {
  const monthlyAnnualized = tier.monthly * 12
  const savings = Math.max(0, monthlyAnnualized - tier.yearly)
  const savingsPct = monthlyAnnualized > 0 ? Math.round((savings / monthlyAnnualized) * 100) : 0
  return {
    monthlyEquivalent: Math.round(tier.yearly / 12),
    yearlyTotal: tier.yearly,
    monthlyAnnualized,
    savings,
    savingsPct,
  }
}
