// Canonical EXFCT plan data (Pricing Schedule 2026.2). Plan codes are
// `<base>-<interval>` and are the Stripe Price lookup keys; rtfct-connect
// scripts/stripe-sync-catalog.mjs mirrors this file into Stripe.

export type BillingInterval = 'monthly' | 'yearly'

// localStorage keys (spec §XIII.7).
export const LS_SELECTED_PLAN = 'rtfct_selected_plan'
export const LS_BILLING_INTERVAL = 'rtfct_billing_interval'
export const LS_BILLING_PREFERENCE = 'rtfct_billing_preference'
export const LS_PARTNER_REF = 'rtfct_partner_ref'
/** Provisioned tenant ID, written by the portal once an operator is signed in. */
export const LS_TENANT_ID = 'rtfct_tenant_id'

export interface RecordTier {
  /** Base code without interval suffix, e.g. `practice` or `practice-plus`. */
  base: string
  name: string
  monthly: number
  yearly: number
  /** One-line description of who the tier is for. */
  fit: string
  /** Includes the Clearance (+) enforcement layer (the "+" track). */
  interceptor: boolean
  /** Sizing guide for recommendations only — not a contractual limit. */
  suggestedSystems: number
  suggestedRecords: number
  /** Included usage per month; null on Sovereign means custom / dedicated pool. */
  includedRequests: number | null
  includedTokens: number | null
  includedRegistryChecks: number | null
  /** Record request overage, USD per 1,000 requests; null means custom. */
  overagePer1k: number | null
  /** Token overage, USD per 1M tokens; null means custom. */
  tokenOveragePer1m: number | null
  highlighted?: boolean
}

/** Version of the published price list that every EXFCT agreement incorporates by reference. */
export const PRICING_SCHEDULE_VERSION = '2026.2'

/** An annual commitment costs ten months of the monthly price (two months included). */
export const ANNUAL_MULTIPLIER = 10

export const yearlyOf = (monthly: number) => monthly * ANNUAL_MULTIPLIER

/** Included usage and overage per tier base (Record and Clearance share them). */
const QUOTAS: Record<
  string,
  { requests: number | null; tokens: number | null; registryChecks: number | null; overagePer1k: number | null; tokenOveragePer1m: number | null }
> = {
  emergent: { requests: 250_000, tokens: 500_000_000, registryChecks: 250_000, overagePer1k: 0.35, tokenOveragePer1m: 0.02 },
  practice: { requests: 1_000_000, tokens: 2_000_000_000, registryChecks: 1_000_000, overagePer1k: 0.25, tokenOveragePer1m: 0.02 },
  firm: { requests: 3_500_000, tokens: 7_000_000_000, registryChecks: 3_500_000, overagePer1k: 0.15, tokenOveragePer1m: 0.02 },
  enterprise: { requests: 10_000_000, tokens: 20_000_000_000, registryChecks: 10_000_000, overagePer1k: 0.08, tokenOveragePer1m: 0.015 },
  sovereign: { requests: null, tokens: null, registryChecks: null, overagePer1k: null, tokenOveragePer1m: null },
}

const rootBase = (base: string) => base.replace(/-plus$/, '')

const tier = (
  base: string,
  name: string,
  monthly: number,
  fit: string,
  interceptor: boolean,
  suggestedSystems: number,
  suggestedRecords: number,
): RecordTier => {
  const q = QUOTAS[rootBase(base)]
  return {
    base,
    name,
    monthly,
    yearly: yearlyOf(monthly),
    fit,
    interceptor,
    suggestedSystems,
    suggestedRecords,
    includedRequests: q?.requests ?? null,
    includedTokens: q?.tokens ?? null,
    includedRegistryChecks: q?.registryChecks ?? null,
    overagePer1k: q?.overagePer1k ?? null,
    tokenOveragePer1m: q?.tokenOveragePer1m ?? null,
  }
}

// RECORD — every customer starts here. Record + VLT.
export const RECORD_TIERS: RecordTier[] = [
  tier('emergent', 'Emergent', 2400, 'Small organisations: a basic, tamper-evident audit trail.', false, 1, 250000),
  tier('practice', 'Practice', 4800, 'Growing organisations: full VLT access.', false, 3, 1000000),
  tier('firm', 'Firm', 9600, 'Mid-market: gap analysis for one regulation; forensic module available.', false, 5, 3500000),
  tier('enterprise', 'Enterprise', 18000, 'Enterprise security: custom rule corpus for one vertical; dedicated infrastructure option.', false, 10, 10000000),
  tier('sovereign', 'Sovereign', 25000, 'Maximum sovereignty: single-tenant isolation, air-gapped and on-premise options.', false, Infinity, Infinity),
]

/** Clearance (+): inline enforcement added to a tier. Monthly price by tier; annual is ten months. */
export const CLEARANCE_ADDON = {
  base: 'clearance-plus',
  name: 'Clearance (+)',
  fit: 'Inline reverse proxy and edge enforcement gateway: prompts and completions are checked against your policy before delivery.',
  monthlyByBase: { emergent: 2000, practice: 3500, firm: 6500, enterprise: 12000, sovereign: 15000 } as Readonly<Record<string, number>>,
} as const

const PLUS_FIT: Readonly<Record<string, string>> = {
  emergent: 'Entry enforcement: real-time checks for a small AI footprint.',
  practice: 'Full enforcement on your primary AI systems.',
  firm: 'Mid-market enforcement with incident reconstruction; forensic module available.',
  enterprise: 'Enterprise enforcement: custom rule corpus, priority enforcement, dedicated infrastructure option.',
  sovereign: 'Maximum sovereignty plus enforcement: air-gapped, on-premise enforcement engine.',
}

// RECORD + CLEARANCE (+) — each tier with the Clearance (+) add-on included in one plan code.
export const RECORD_PLUS_TIERS: RecordTier[] = RECORD_TIERS.map((t) =>
  tier(`${t.base}-plus`, `${t.name}+`, t.monthly + CLEARANCE_ADDON.monthlyByBase[t.base], PLUS_FIT[t.base], true, t.suggestedSystems, t.suggestedRecords),
)

export const ALL_TIERS: RecordTier[] = [...RECORD_TIERS, ...RECORD_PLUS_TIERS]

/** Builder: self-serve Record logging, bought by card through Stripe Checkout. */
export const BUILDER_PLAN = {
  base: 'builder',
  name: 'Builder',
  monthly: 299,
  yearly: 2990,
  fit: 'Self-serve Record logging for small teams building on AI.',
  retentionDays: 30,
  wormLock: false,
  maxAgents: 2,
  includedRequests: 50_000,
  includedTokens: 5_000_000,
  includedRegistryChecks: 5_000,
  registryJurisdictions: ['US-FED'],
  support: 'Documentation support',
} as const

/** 10-Day Isolated Sandbox: free, corporate email only, one per corporate domain. */
export const SANDBOX_PLAN = {
  base: 'sandbox',
  name: '10-Day Isolated Sandbox',
  amount: 0,
  hours: 240,
  readOnlyGraceHours: 24,
  maxAgents: 2,
  includedRequests: 50_000,
  includedTokens: 5_000_000,
  includedRegistryChecks: 10_000,
  cardRequired: false,
  corporateEmailOnly: true,
  renewablePerDomain: false,
} as const

export const planCode = (base: string, interval: BillingInterval) => `${base}-${interval}`

/** EXFCT Connect: the order page (contract, signing, invoice) and the self-serve entry points. */
export const CONNECT_URL = 'https://connect.exfct.com'
export const BUILDER_CHECKOUT_URL = `${CONNECT_URL}/builder`
export const SANDBOX_SIGNUP_URL = `${CONNECT_URL}/sandbox`

/** Connect order page with a plan code and add-on bases preselected. */
export function orderHref(code: string, addons: readonly string[] = []): string {
  const q = new URLSearchParams({ plan: code })
  if (addons.length) q.set('addons', addons.join(','))
  return `${CONNECT_URL}/order?${q.toString()}`
}

// Valid /commit plan codes (spec §II State Rules / §XIII.6).
export const VALID_COMMIT_CODES = new Set<string>(
  ALL_TIERS.flatMap((t) => [planCode(t.base, 'monthly'), planCode(t.base, 'yearly')])
)

export interface ResolvedPlan {
  code: string
  base: string
  name: string
  interval: BillingInterval
  amount: number
  fit: string
  interceptor: boolean
}

export function resolvePlan(code: string | null | undefined): ResolvedPlan | null {
  if (!code || !VALID_COMMIT_CODES.has(code)) return null
  const interval: BillingInterval = code.endsWith('-yearly') ? 'yearly' : 'monthly'
  const base = code.replace(/-(monthly|yearly)$/, '')
  const t = ALL_TIERS.find((x) => x.base === base)
  if (!t) return null
  return {
    code,
    base,
    name: t.name,
    interval,
    amount: interval === 'yearly' ? t.yearly : t.monthly,
    fit: t.fit,
    interceptor: t.interceptor,
  }
}

// Tribunal: the agent-runtime layer. Sold as an add-on on Firm (Observe,
// tribunal-std) and Enterprise (Enforce, tribunal-deep), Record or Clearance (+),
// billed as its own Stripe subscription item; included with Sovereign (Orchestrate).
export const TRIBUNAL_ADDON: {
  base: 'tribunal'
  name: string
  fit: string
  monthlyByBase: Readonly<Record<string, number>>
  codeByBase: Readonly<Record<string, string>>
  layerByBase: Readonly<Record<string, string>>
  eligible: readonly string[]
  included: readonly string[]
} = {
  base: 'tribunal',
  name: 'Tribunal',
  fit: 'Embedded runtime guard for autonomous agent loops: every tool call, data access and autonomous action is gated and sealed into Record with its full causal chain.',
  monthlyByBase: { firm: 3500, enterprise: 5000 },
  codeByBase: { firm: 'tribunal-std', enterprise: 'tribunal-deep' },
  layerByBase: { firm: 'Observe', enterprise: 'Enforce', sovereign: 'Orchestrate' },
  eligible: ['firm', 'firm-plus', 'enterprise', 'enterprise-plus'],
  included: ['sovereign', 'sovereign-plus'],
}

/** Lowest TRIBUNAL price ("from"), for listings that are not tied to one tier. */
export function tribunalPrice(interval: BillingInterval): { code: string; amount: number } | null {
  return tribunalOffer('firm', interval)
}

/** The add-on price for this base plan, or null when it cannot be added to it. */
export function tribunalOffer(base: string, interval: BillingInterval): { code: string; amount: number } | null {
  if (!TRIBUNAL_ADDON.eligible.includes(base)) return null
  const root = rootBase(base)
  const m = TRIBUNAL_ADDON.monthlyByBase[root]
  const sku = TRIBUNAL_ADDON.codeByBase[root]
  if (m === undefined || !sku) return null
  return { code: planCode(sku, interval), amount: interval === 'yearly' ? yearlyOf(m) : m }
}

const PRACTICE_AND_UP = ['practice', 'practice-plus', 'firm', 'firm-plus', 'enterprise', 'enterprise-plus', 'sovereign', 'sovereign-plus'] as const

/** Monthly-priced modules (annual is ten months); `included` tiers get them at no charge. */
export const MODULE_ADDONS = [
  {
    base: 'forensic',
    name: 'Forensic Discovery Module',
    fit: 'Incident reconstruction and chain-of-custody tooling.',
    monthly: 2000,
    yearly: yearlyOf(2000),
    eligible: ['firm', 'firm-plus'],
    included: ['enterprise', 'enterprise-plus', 'sovereign', 'sovereign-plus'],
  },
  {
    base: 'dedicated-infra',
    name: 'Dedicated Single-Tenant Infrastructure',
    fit: 'Your Record service on infrastructure no other customer shares.',
    monthly: 4500,
    yearly: yearlyOf(4500),
    eligible: ['enterprise', 'enterprise-plus'],
    included: ['sovereign', 'sovereign-plus'],
  },
  {
    base: 'internal-branding',
    name: 'Custom Internal Branding',
    fit: 'Your internal domain and logo on the EXFCT portal and exports. Not for resale.',
    monthly: 2000,
    yearly: yearlyOf(2000),
    eligible: PRACTICE_AND_UP,
    included: [],
  },
] as const

/** Usage-priced terms that apply to every tier. */
export const USAGE_TERMS = {
  tokenOveragePer1m: 0.02,
  retentionExtensionPer1mTokensPerYear: 0.005,
  activeStorageOveragePerGbMonth: 5,
  legalEscrowPerGbYear: 5,
  legalEscrowMinimumPerYear: 2500,
  defaultRetentionDays: 1095,
  employmentRetentionDays: 1460,
  annualBucketEligible: ['enterprise', 'enterprise-plus', 'sovereign', 'sovereign-plus'],
  warningPercent: 80,
  suspensionPercent: 150,
  suspensionGraceDays: 30,
} as const

export const tribunalIncluded = (base: string) => TRIBUNAL_ADDON.included.includes(base)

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
