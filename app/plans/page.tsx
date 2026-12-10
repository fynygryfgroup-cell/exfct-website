"use client"
import { PageBanner } from '@/components/templates'

import { Suspense, useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  BUILDER_CHECKOUT_URL,
  BUILDER_PLAN,
  CLEARANCE_ADDON,
  MODULE_ADDONS,
  RECORD_PLUS_TIERS,
  RECORD_TIERS,
  SANDBOX_PLAN,
  SANDBOX_SIGNUP_URL,
  TRIBUNAL_ADDON,
  USAGE_TERMS,
  LS_BILLING_INTERVAL,
  LS_BILLING_PREFERENCE,
  LS_SELECTED_PLAN,
  formatUSD,
  orderHref,
  planCode,
  tribunalIncluded,
  tribunalOffer,
  yearlyOf,
  type BillingInterval,
  type RecordTier,
} from "@/lib/plans"
import { FX_CURRENCIES, USD_ONLY_DISCLAIMER, currencyFor, estimate, formatMoney, type FxCurrency, type FxRates } from "@/lib/fx"

const GOLD = "#C9A227"
const CARD = { background: "#050505", border: "1px solid rgba(255,255,255,0.5)" }

type Track = "record" | "clearance"

const count = (n: number | null, none: string) => (n === null ? none : n.toLocaleString("en-US"))
const tokens = (n: number | null) =>
  n === null ? "Dedicated Pool" : n >= 1e9 ? `${n / 1e9}B` : n >= 1e6 ? `${n / 1e6}M` : n.toLocaleString("en-US")
const rate = (n: number | null, digits: number) => (n === null ? "Custom" : `$${n.toFixed(digits)}`)
const rootOf = (base: string) => base.replace(/-plus$/, "")

interface Fx {
  currency: FxCurrency
  rates: FxRates
}

function Local({ usd, per, fx }: { usd: number; per: string; fx: Fx }) {
  if (fx.currency === "USD") return null
  const local = estimate(usd, fx.currency, fx.rates)
  if (local === null) return null
  return (
    <span className="block text-[11px] text-[#F0F0F0]/50 mt-1">
      ≈ {formatMoney(local, fx.currency)} / {per} · billed in USD
    </span>
  )
}

function PlansPageInner() {
  const params = useSearchParams()
  const [interval, setInterval] = useState<BillingInterval>("monthly")
  const [track, setTrack] = useState<Track>("record")
  const [fx, setFx] = useState<Fx>({ currency: "USD", rates: {} })
  const [storedCode, setStoredCode] = useState<string | null>(null)
  const [configTier, setConfigTier] = useState<string>("practice")
  const [addons, setAddons] = useState<string[]>([])

  useEffect(() => {
    try {
      const pref = localStorage.getItem(LS_BILLING_PREFERENCE)
      if (pref === "monthly" || pref === "yearly") setInterval(pref)
      setStoredCode(localStorage.getItem(LS_SELECTED_PLAN))
    } catch {
      /* localStorage unavailable */
    }
  }, [])

  // Deep links from /exposure: /plans?tier=firm&clearance=true&tribunal=true
  useEffect(() => {
    const tier = params.get("tier")
    if (tier && RECORD_TIERS.some((t) => t.base === tier)) setConfigTier(tier)
    if (params.get("clearance") === "true") setTrack("clearance")
    if (params.get("tribunal") === "true") setAddons((a) => (a.includes("tribunal") ? a : [...a, "tribunal"]))
    const iv = params.get("interval")
    if (iv === "monthly" || iv === "yearly") setInterval(iv)
  }, [params])

  useEffect(() => {
    let cancelled = false
    fetch("/api/fx")
      .then((r) => (r.ok ? r.json() : null))
      .then((body: { rates?: FxRates; country?: string | null } | null) => {
        if (cancelled || !body) return
        const guess = currencyFor(body.country) !== "USD" ? currencyFor(body.country) : currencyFor(navigator.language)
        setFx({ currency: guess, rates: body.rates ?? {} })
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  function chooseInterval(next: BillingInterval) {
    setInterval(next)
    try {
      localStorage.setItem(LS_BILLING_PREFERENCE, next)
    } catch {
      /* ignore */
    }
  }

  function remember(code: string) {
    try {
      localStorage.setItem(LS_SELECTED_PLAN, code)
      localStorage.setItem(LS_BILLING_INTERVAL, interval)
    } catch {
      /* ignore */
    }
  }

  const tiers = track === "clearance" ? RECORD_PLUS_TIERS : RECORD_TIERS
  const per = interval === "yearly" ? "yr" : "mo"

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <PageBanner size="info" eyebrow={"Licensing & Plans"} title={"EXFCT Infrastructure Licensing"} tagline={"Predictable capacity. Zero hidden multipliers."} />

      <div className="px-6 lg:px-20 max-w-6xl mx-auto pt-10 flex flex-col items-center gap-4">
        <p className="text-sm text-[#F0F0F0]/70 text-center">
          Select Monthly Billing or Annual Commitment (Save 2 Months / 10× Multiplier).
        </p>
        <div className="flex flex-col sm:flex-row" style={{ border: "1px solid rgba(255,255,255,0.5)" }}>
          {([
            ["record", "Record"],
            ["clearance", "Record + Clearance (+)"],
          ] as [Track, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTrack(id)}
              className="px-8 py-4 text-[13px] uppercase tracking-[0.15em]"
              style={{ background: track === id ? GOLD : "transparent", color: track === id ? "#050505" : "#FFFFFF" }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="inline-flex" style={{ background: "#1A1A1A" }}>
          {(["monthly", "yearly"] as BillingInterval[]).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => chooseInterval(opt)}
              className="px-6 py-2 text-[12px] uppercase tracking-[0.1em]"
              style={{ background: interval === opt ? "#F0F0F0" : "transparent", color: interval === opt ? "#050505" : "#FFFFFF" }}
            >
              {opt === "monthly" ? "Monthly billing" : "Annual commitment"}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2" aria-label="Display currency">
          {FX_CURRENCIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFx((f) => ({ ...f, currency: c }))}
              className="px-3 py-1 text-[11px] uppercase tracking-[0.1em]"
              style={{ border: `1px solid ${fx.currency === c ? GOLD : "rgba(255,255,255,0.5)"}`, color: fx.currency === c ? GOLD : "#F0F0F0" }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <section id={track} className="px-6 lg:px-20 max-w-6xl mx-auto py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {tiers.map((tier) => (
            <TierCard
              key={tier.base}
              tier={tier}
              interval={interval}
              fx={fx}
              selected={storedCode === planCode(tier.base, interval)}
              onSelect={() => remember(planCode(tier.base, interval))}
            />
          ))}
        </div>
        <p className="text-xs text-[#F0F0F0]/60 max-w-4xl mx-auto mt-8 text-center">
          {USD_ONLY_DISCLAIMER} Local currency figures displayed on this page are indicative estimates calculated from
          current exchange rates for evaluation purposes only. Applicable regional taxes (VAT/GST) and final card
          conversion rates are calculated at checkout.
        </p>
      </section>

      <EntryBar fx={fx} />

      <Expansions interval={interval} fx={fx} />

      <Configurator
        tier={configTier}
        setTier={setConfigTier}
        clearance={track === "clearance"}
        setClearance={(on) => setTrack(on ? "clearance" : "record")}
        interval={interval}
        addons={addons}
        setAddons={setAddons}
        fx={fx}
        per={per}
        onOrder={remember}
      />

      <section id="partners" className="px-6 lg:px-20 max-w-6xl mx-auto py-16 mt-8 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.5)" }}>
        <h2 className="uppercase font-light text-2xl mb-4">Channel &amp; Ecosystem Partnerships — Lift As We Climb</h2>
        <p className="text-sm text-[#F0F0F0]/70 max-w-3xl mx-auto mb-6">
          Extending EXFCT to your clients or embedding verifiable compliance into your advisory practice? CIVITAS GROUP
          LLC operates two structured partner tracks:
        </p>
        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto text-left mb-8">
          <div className="p-6" style={CARD}>
            <p className="uppercase tracking-[0.1em] text-sm mb-2" style={{ color: GOLD }}>Referral Partners</p>
            <p className="text-sm text-[#F0F0F0]/70">
              Introduce qualified enterprise buyers contracting directly with CIVITAS GROUP LLC at published retail
              rates and earn a 15% commission on collected first-year Annual Contract Value.
            </p>
          </div>
          <div className="p-6" style={CARD}>
            <p className="uppercase tracking-[0.1em] text-sm mb-2" style={{ color: GOLD }}>Licensed White-Label Resellers</p>
            <p className="text-sm text-[#F0F0F0]/70">
              Qualified consultancies, MSPs, and platform operators committing $25,000 USD/yr in platform access unlock
              full white-label portal deployment and a 20% wholesale discount across base tiers and add-ons.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/partners" className="prague-btn inline-flex">
            <span className="a-btn-line" />
            Apply for referral track
          </Link>
          <Link href="/partners" className="prague-btn inline-flex">
            <span className="a-btn-line" />
            Request reseller schedule
          </Link>
        </div>
      </section>

      <section className="px-6 lg:px-20 max-w-6xl mx-auto py-12 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.5)" }}>
        <h2 className="uppercase font-light text-2xl mb-4">Building an Early-Stage AI Startup?</h2>
        <p className="text-sm text-[#F0F0F0]/70 max-w-3xl mx-auto mb-8">
          Qualifying pre-seed and seed startups (&lt; 24 months incorporated, under $1M in funding or revenue) can apply
          for the EXFCT Founder&apos;s Pass, receiving 12 months of sandboxed Record + VLT infrastructure at $0 to build
          verifiable compliance from Day 1.
        </p>
        <Link href="/founders-pass" className="prague-btn inline-flex">
          <span className="a-btn-line" />
          Apply for Founder&apos;s Pass
        </Link>
      </section>

      <div className="h-16" />
    </main>
  )
}

function TierCard({
  tier,
  interval,
  fx,
  selected,
  onSelect,
}: {
  tier: RecordTier
  interval: BillingInterval
  fx: Fx
  selected: boolean
  onSelect: () => void
}) {
  const code = planCode(tier.base, interval)
  const amount = interval === "yearly" ? tier.yearly : tier.monthly
  const per = interval === "yearly" ? "yr" : "mo"
  const root = rootOf(tier.base)
  const sovereign = root === "sovereign"
  const layer = TRIBUNAL_ADDON.layerByBase[root]
  const tribunal = tribunalIncluded(tier.base) ? `${layer} included` : layer ? `${layer} add-on` : "—"
  const rows: [string, string][] = [
    ["Requests / mo", sovereign ? "Custom / Negotiated" : count(tier.includedRequests, "Custom / Negotiated")],
    ["Tokens / mo", tokens(tier.includedTokens)],
    ["Registry checks / mo", count(tier.includedRegistryChecks, "Dedicated Pool")],
    ["Request overage / 1k", rate(tier.overagePer1k, 2)],
    ["Token overage / 1M", rate(tier.tokenOveragePer1m, 3)],
    ["Tribunal", tribunal],
    ["Service level", "Contractual SLA"],
  ]
  return (
    <div data-plan-code={code} className="p-6 flex flex-col" style={{ ...CARD, border: `1px solid ${selected ? GOLD : "rgba(255,255,255,0.5)"}` }}>
      <h2 className="text-lg uppercase tracking-[0.05em] text-center mb-4">{tier.name}</h2>
      <p className="text-2xl text-center">
        {formatUSD(amount)}
        <span className="text-sm text-[#F0F0F0]/60 ml-1">/{per}</span>
      </p>
      <div className="text-center">
        <Local usd={amount} per={per} fx={fx} />
        {interval === "yearly" && (
          <span className="block mt-2 text-[11px] uppercase tracking-[0.15em] text-[#F0F0F0]/70">Two months included</span>
        )}
      </div>
      <p className="text-sm text-[#F0F0F0]/70 my-5">{tier.fit}</p>
      <dl className="text-xs space-y-2 mb-6 flex-grow">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.5)" }}>
            <dt className="text-[#F0F0F0]/50 pb-1">{k}</dt>
            <dd className="text-right pb-1">{v}</dd>
          </div>
        ))}
      </dl>
      <a href={orderHref(code)} onClick={onSelect} className="prague-btn w-full justify-center">
        <span className="a-btn-line" />
        Select
      </a>
    </div>
  )
}

function EntryBar({ fx }: { fx: Fx }) {
  return (
    <section className="px-6 lg:px-20 max-w-6xl mx-auto pb-10">
      <div className="grid md:grid-cols-2 gap-px" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.5)" }}>
        <div className="p-6 bg-[#050505]">
          <p className="uppercase tracking-[0.1em] text-sm" style={{ color: GOLD }}>
            {SANDBOX_PLAN.name} ($0 · {SANDBOX_PLAN.hours} Hours)
          </p>
          <p className="text-sm text-[#F0F0F0]/70 mt-3">
            Corporate email required (free consumer domains are not accepted), no credit card upfront. Capped at{" "}
            {SANDBOX_PLAN.includedRequests.toLocaleString("en-US")} requests, {tokens(SANDBOX_PLAN.includedTokens)} tokens,{" "}
            {SANDBOX_PLAN.maxAgents} agents and {SANDBOX_PLAN.includedRegistryChecks.toLocaleString("en-US")} Regulation
            Registry checks. One per corporate domain; data is purged automatically after a{" "}
            {SANDBOX_PLAN.readOnlyGraceHours}-hour read-only grace period.
          </p>
          <a href={SANDBOX_SIGNUP_URL} className="prague-btn inline-flex mt-5">
            <span className="a-btn-line" />
            Start 10-day sandbox
          </a>
        </div>
        <div className="p-6 bg-[#050505]">
          <p className="uppercase tracking-[0.1em] text-sm" style={{ color: GOLD }}>
            {BUILDER_PLAN.name} ({formatUSD(BUILDER_PLAN.monthly)}/mo · {formatUSD(BUILDER_PLAN.yearly)}/yr)
          </p>
          <Local usd={BUILDER_PLAN.monthly} per="mo" fx={fx} />
          <p className="text-sm text-[#F0F0F0]/70 mt-3">
            Self-serve card checkout. Record logging only, {BUILDER_PLAN.retentionDays}-day rolling retention (no WORM
            lock), {BUILDER_PLAN.maxAgents} active agents, {BUILDER_PLAN.includedRequests.toLocaleString("en-US")}{" "}
            requests and {tokens(BUILDER_PLAN.includedTokens)} tokens a month,{" "}
            {BUILDER_PLAN.includedRegistryChecks.toLocaleString("en-US")} US-Federal Regulation Registry checks a month.
            Documentation support.
          </p>
          <a href={BUILDER_CHECKOUT_URL} className="prague-btn inline-flex mt-5">
            <span className="a-btn-line" />
            Buy Builder
          </a>
        </div>
      </div>
    </section>
  )
}

const label = (bases: readonly string[]) =>
  [...new Set(bases.map(rootOf))].map((b) => b[0].toUpperCase() + b.slice(1)).join(" & ")

function Expansions({ interval, fx }: { interval: BillingInterval; fx: Fx }) {
  const per = interval === "yearly" ? "yr" : "mo"
  const price = (m: number) => (interval === "yearly" ? yearlyOf(m) : m)
  const rows: { name: string; fit: string; prices: [string, number][]; included: string }[] = [
    {
      name: CLEARANCE_ADDON.name,
      fit: CLEARANCE_ADDON.fit,
      prices: Object.entries(CLEARANCE_ADDON.monthlyByBase).map(([b, m]) => [b, price(m)]),
      included: "",
    },
    {
      name: TRIBUNAL_ADDON.name,
      fit: TRIBUNAL_ADDON.fit,
      prices: Object.entries(TRIBUNAL_ADDON.monthlyByBase).map(([b, m]) => [`${b} (${TRIBUNAL_ADDON.layerByBase[b]})`, price(m)]),
      included: `Orchestrate included in ${label(TRIBUNAL_ADDON.included)}`,
    },
    ...MODULE_ADDONS.map((m) => ({
      name: m.name,
      fit: m.fit,
      prices: [[label(m.eligible), price(m.monthly)]] as [string, number][],
      included: m.included.length ? `Included in ${label(m.included)}` : "",
    })),
  ]
  return (
    <section id="add-ons" className="px-6 lg:px-20 max-w-6xl mx-auto py-10" style={{ borderTop: "1px solid rgba(255,255,255,0.5)" }}>
      <h2 className="uppercase font-light text-2xl mb-6 text-center">Modular Capability Expansions</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {rows.map((r) => (
          <div key={r.name} className="p-6" style={CARD}>
            <p className="uppercase tracking-[0.1em] text-sm mb-2" style={{ color: GOLD }}>{r.name}</p>
            <p className="text-sm text-[#F0F0F0]/70 mb-3">{r.fit}</p>
            <ul className="text-xs space-y-1">
              {r.prices.map(([who, usd]) => (
                <li key={who}>
                  <span className="capitalize">{who}</span>: +{formatUSD(usd)}/{per}
                  <Local usd={usd} per={per} fx={fx} />
                </li>
              ))}
            </ul>
            {r.included ? <p className="text-xs text-[#F0F0F0]/60 mt-2">{r.included}</p> : null}
          </div>
        ))}
        <div className="p-6" style={CARD}>
          <p className="uppercase tracking-[0.1em] text-sm mb-2" style={{ color: GOLD }}>Storage &amp; Retention Metering</p>
          <ul className="text-xs space-y-1 text-[#F0F0F0]/80">
            <li>Active storage overage: {formatUSD(USAGE_TERMS.activeStorageOveragePerGbMonth)}/GB/mo</li>
            <li>
              Extended active retention (&gt;{USAGE_TERMS.defaultRetentionDays.toLocaleString("en-US")} days): $
              {USAGE_TERMS.retentionExtensionPer1mTokensPerYear}/1M tokens/yr
            </li>
            <li>
              Post-termination VLT Legal Escrow: {formatUSD(USAGE_TERMS.legalEscrowPerGbYear)}/GB/yr (
              {formatUSD(USAGE_TERMS.legalEscrowMinimumPerYear)}/yr minimum)
            </li>
            <li>
              Usage alerts at {USAGE_TERMS.warningPercent}% of any included quantity. Above {USAGE_TERMS.suspensionPercent}% and
              after {USAGE_TERMS.suspensionGraceDays} days of unpaid overage notice, ingestion pauses and queues; no data is
              deleted.
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Configurator({
  tier,
  setTier,
  clearance,
  setClearance,
  interval,
  addons,
  setAddons,
  fx,
  per,
  onOrder,
}: {
  tier: string
  setTier: (t: string) => void
  clearance: boolean
  setClearance: (on: boolean) => void
  interval: BillingInterval
  addons: string[]
  setAddons: (f: (a: string[]) => string[]) => void
  fx: Fx
  per: string
  onOrder: (code: string) => void
}) {
  const base = clearance ? `${tier}-plus` : tier
  const plan = [...RECORD_TIERS, ...RECORD_PLUS_TIERS].find((t) => t.base === base)!
  const planAmount = interval === "yearly" ? plan.yearly : plan.monthly
  const options = useMemo(() => {
    const out: { key: string; name: string; sku: string; amount: number | null }[] = []
    const t = tribunalOffer(base, interval)
    if (t) out.push({ key: "tribunal", name: `Tribunal ${TRIBUNAL_ADDON.layerByBase[tier]}`, sku: t.code.replace(/-(monthly|yearly)$/, ""), amount: t.amount })
    else if (tribunalIncluded(base)) out.push({ key: "tribunal", name: "Tribunal Orchestrate", sku: "", amount: null })
    for (const m of MODULE_ADDONS) {
      if ((m.included as readonly string[]).includes(base)) out.push({ key: m.base, name: m.name, sku: "", amount: null })
      else if ((m.eligible as readonly string[]).includes(base))
        out.push({ key: m.base, name: m.name, sku: m.base, amount: interval === "yearly" ? m.yearly : m.monthly })
    }
    return out
  }, [base, interval, tier])
  const chosen = options.filter((o) => o.amount !== null && addons.includes(o.key))
  const total = planAmount + chosen.reduce((s, o) => s + (o.amount ?? 0), 0)
  const code = planCode(base, interval)
  const toggle = (key: string) => setAddons((a) => (a.includes(key) ? a.filter((x) => x !== key) : [...a, key]))

  return (
    <section id="configure" className="px-6 lg:px-20 max-w-6xl mx-auto py-10" style={{ borderTop: "1px solid rgba(255,255,255,0.5)" }}>
      <h2 className="uppercase font-light text-2xl mb-6 text-center">Configure Your License</h2>
      <div className="grid lg:grid-cols-[2fr_1fr] gap-4">
        <div className="p-6 space-y-6" style={CARD}>
          <div className="flex flex-wrap gap-2">
            {RECORD_TIERS.map((t) => (
              <button
                key={t.base}
                type="button"
                onClick={() => setTier(t.base)}
                className="px-4 py-2 text-[12px] uppercase tracking-[0.1em]"
                style={{ border: `1px solid ${tier === t.base ? GOLD : "rgba(255,255,255,0.5)"}`, color: tier === t.base ? GOLD : "#F0F0F0" }}
              >
                {t.name}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 text-sm cursor-pointer">
            <input type="checkbox" checked={clearance} onChange={(e) => setClearance(e.target.checked)} className="h-4 w-4" style={{ accentColor: GOLD }} />
            {CLEARANCE_ADDON.name} (+{formatUSD(interval === "yearly" ? yearlyOf(CLEARANCE_ADDON.monthlyByBase[tier]) : CLEARANCE_ADDON.monthlyByBase[tier])}/{per})
          </label>
          {options.map((o) =>
            o.amount === null ? (
              <p key={o.key} className="text-sm text-[#F0F0F0]/70">{o.name}: included</p>
            ) : (
              <label key={o.key} className="flex items-center gap-3 text-sm cursor-pointer">
                <input type="checkbox" checked={addons.includes(o.key)} onChange={() => toggle(o.key)} className="h-4 w-4" style={{ accentColor: GOLD }} />
                {o.name} (+{formatUSD(o.amount)}/{per})
              </label>
            )
          )}
        </div>
        <div className="p-6 flex flex-col" style={{ ...CARD, border: `1px solid ${GOLD}` }}>
          <p className="uppercase tracking-[0.1em] text-sm">{plan.name}</p>
          <p className="text-2xl mt-2">
            {formatUSD(total)}
            <span className="text-sm text-[#F0F0F0]/60 ml-1">/{per}</span>
          </p>
          <Local usd={total} per={per} fx={fx} />
          <p className="text-xs text-[#F0F0F0]/60 mt-3 flex-grow">{USD_ONLY_DISCLAIMER}</p>
          <a href={orderHref(code, chosen.map((o) => o.sku))} onClick={() => onOrder(code)} className="prague-btn w-full justify-center mt-6">
            <span className="a-btn-line" />
            Continue to order
          </a>
        </div>
      </div>
    </section>
  )
}

export default function PlansPage() {
  return (
    <Suspense fallback={null}>
      <PlansPageInner />
    </Suspense>
  )
}
