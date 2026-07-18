// Canonical RTFCT plan data (spec §III / §XI). The frontend must reference
// these exact Lago plan codes when calling checkout / provisioning APIs.

export type BillingInterval = 'monthly' | 'yearly'

// localStorage keys (spec §XIII.7).
export const LS_SELECTED_PLAN = 'rtfct_selected_plan'
export const LS_BILLING_INTERVAL = 'rtfct_billing_interval'
export const LS_BILLING_PREFERENCE = 'rtfct_billing_preference'
export const LS_PARTNER_REF = 'rtfct_partner_ref'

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
  { base: 'dedicated', name: 'Dedicated', monthly: 18000, yearly: 180000, records: 'Unlimited', systems: '10', seats: '100' },
  { base: 'sovereign_vault', name: 'Sovereign Vault', monthly: 25000, yearly: 250000, records: 'Unlimited', systems: 'Unlimited', seats: 'Unlimited', highlighted: true },
]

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
  { name: 'Dedicated', base: '$5,000/mo', perDevice: '$800/mo' },
  { name: 'Sovereign Vault', base: '$7,500/mo', perDevice: '$1,200/mo' },
]

export const planCode = (base: string, interval: BillingInterval) => `${base}_${interval}`

// Valid /commit plan codes (spec §II State Rules / §XIII.6).
export const VALID_COMMIT_CODES = new Set<string>(
  RECORD_TIERS.flatMap((t) => [planCode(t.base, 'monthly'), planCode(t.base, 'yearly')])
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
  if (!tier) return null
  return {
    code,
    base,
    name: tier.name,
    interval,
    amount: interval === 'yearly' ? tier.yearly : tier.monthly,
    records: tier.records,
  }
}

export const formatUSD = (n: number) => `$${n.toLocaleString('en-US')}`
