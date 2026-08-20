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
export const RECORD_TIERS: RecordTier[] = [
  { base: 'community_s', name: 'Community S', monthly: 2400, yearly: 24000, records: '10k', systems: '1', seats: '5' },
  { base: 'community_m', name: 'Community M', monthly: 4800, yearly: 48000, records: '50k', systems: '1', seats: '10' },
  { base: 'community_l', name: 'Community L', monthly: 7200, yearly: 72000, records: '150k', systems: '1', seats: '20' },
  { base: 'forensic', name: 'Forensic', monthly: 9600, yearly: 96000, records: '300k', systems: '3', seats: '50' },
  { base: 'fortress', name: 'Fortress', monthly: 15000, yearly: 150000, records: '500k', systems: '5', seats: '75' },
  { base: 'dedicated', name: 'Dedicated', monthly: 18000, yearly: 180000, records: 'Unlimited', systems: '10', seats: '100' },
  { base: 'sovereign_vault', name: 'Sovereign Vault', monthly: 25000, yearly: 250000, records: 'Unlimited', systems: 'Unlimited', seats: 'Unlimited', highlighted: true },
]

export const TIER_DESCRIPTIONS: Record<string, string> = {
  community_s: '10k rtfct records, 1 system, 5 seats',
  community_m: '50k rtfct records, 1 system, 10 seats',
  community_l: '150k rtfct records, 1 system, 20 seats',
  forensic: '300k rtfct records, 3 systems, 50 seats',
  fortress: '500k rtfct records, 5 systems, 75 seats',
  dedicated: 'Unlimited rtfct records, 10 systems, 100 seats',
  sovereign_vault: 'Unlimited rtfct records, systems, and seats with sovereign isolation',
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

// ZONE B — INTERCEPTOR (pre-order reservations). $0 commitment until go-live.
export interface InterceptorTier {
  code: string
  name: string
  base: string
  perSystem: string
}
export const INTERCEPTOR_TIERS: InterceptorTier[] = [
  { code: 'interceptor_preorder_community_s', name: 'Community S', base: '$1,200/mo', perSystem: '$400/mo' },
  { code: 'interceptor_preorder_community_m', name: 'Community M', base: '$2,400/mo', perSystem: '$600/mo' },
  { code: 'interceptor_preorder_community_l', name: 'Community L', base: '$3,600/mo', perSystem: '$800/mo' },
  { code: 'interceptor_preorder_forensic', name: 'Forensic', base: '$5,000/mo', perSystem: '$1,000/mo' },
  { code: 'interceptor_preorder_fortress', name: 'Fortress', base: '$6,500/mo', perSystem: '$1,100/mo' },
  { code: 'interceptor_preorder_dedicated', name: 'Dedicated', base: '$7,500/mo', perSystem: '$1,200/mo' },
  { code: 'interceptor_preorder_sovereign_vault', name: 'Sovereign Vault', base: '$10,000/mo', perSystem: '$1,600/mo' },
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
