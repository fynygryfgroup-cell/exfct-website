"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  RECORD_TIERS,
  INTERCEPTOR_TIERS,
  BOUNDARY_TIERS,
  planCode,
  formatUSD,
  yearlyDiscount,
  LS_SELECTED_PLAN,
  LS_BILLING_INTERVAL,
  LS_BILLING_PREFERENCE,
  type BillingInterval,
} from "@/lib/plans"

const GOLD = "#C9A227"
const ORANGE = "#CC5500"

export default function PlansPage() {
  const router = useRouter()
  const [interval, setInterval] = useState<BillingInterval>("yearly")
  const [storedCode, setStoredCode] = useState<string | null>(null)

  // Restore toggle preference and highlight any previously-selected plan.
  useEffect(() => {
    try {
      const pref = localStorage.getItem(LS_BILLING_PREFERENCE)
      if (pref === "monthly" || pref === "yearly") setInterval(pref)
      setStoredCode(localStorage.getItem(LS_SELECTED_PLAN))
    } catch {
      /* localStorage unavailable */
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

  function selectTier(base: string) {
    const code = planCode(base, interval)
    try {
      localStorage.setItem(LS_SELECTED_PLAN, code)
      localStorage.setItem(LS_BILLING_INTERVAL, interval)
    } catch {
      /* ignore */
    }
    router.push(`/commit?plan=${code}`)
  }

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <section className="px-6 lg:px-20 pt-16 pb-10 max-w-6xl mx-auto">
        <h1 className="rtfct-display uppercase text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] mb-4">
          Plans
        </h1>
        <p className="text-[#F0F0F0] text-lg">Select your tier. Commit when ready.</p>
      </section>

      {/* BILLING TOGGLE */}
      <div className="px-6 lg:px-20 max-w-6xl mx-auto mb-12">
        <div className="inline-flex" style={{ background: "#1A1A1A" }}>
          {(["monthly", "yearly"] as BillingInterval[]).map((opt) => {
            const active = interval === opt
            return (
              <button
                key={opt}
                type="button"
                onClick={() => chooseInterval(opt)}
                className="px-6 py-3 text-[13px] uppercase tracking-[0.1em]"
                style={{
                  background: active ? GOLD : "transparent",
                  color: active ? "#050505" : "#FFFFFF",
                }}
              >
                {opt}
              </button>
            )
          })}
        </div>
      </div>

      {/* ZONE A — RECORD */}
      <section className="px-6 lg:px-20 max-w-6xl mx-auto pb-6">
        <p className="text-[13px] uppercase tracking-[0.2em] mb-2" style={{ color: GOLD }}>
          Record — Available Now
        </p>
        <p className="text-sm text-[#F0F0F0]/70 max-w-3xl">
          Every tier includes rtfct, VLT, policy packs for all jurisdictions, and court-ready
          attestations. What changes is volume, not coverage.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {RECORD_TIERS.map((tier) => {
            const code = planCode(tier.base, interval)
            const isStored = storedCode === code
            const disc = yearlyDiscount(tier)
            return (
              <div
                key={tier.base}
                data-plan-code={code}
                className="p-8 flex flex-col"
                style={{
                  background: "#0A0A1A",
                  border: `1px solid ${isStored ? GOLD : "#1A1A1A"}`,
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h2 className="text-xl uppercase tracking-[0.05em]">{tier.name}</h2>
                  {isStored && (
                    <span className="text-[10px] uppercase tracking-[0.15em]" style={{ color: GOLD }}>
                      Selected
                    </span>
                  )}
                </div>
                {interval === "yearly" ? (
                  <>
                    <p className="text-3xl mb-1">
                      {formatUSD(disc.monthlyEquivalent)}
                      <span className="text-sm text-[#F0F0F0]/60 ml-1">/mo</span>
                    </p>
                    <p className="text-sm text-[#F0F0F0]/60">{formatUSD(disc.yearlyTotal)} billed yearly</p>
                    {disc.savings > 0 && (
                      <span
                        className="inline-block mt-2 text-[11px] uppercase tracking-[0.15em] px-2 py-1"
                        style={{ background: ORANGE, color: "#FFFFFF" }}
                      >
                        Save {formatUSD(disc.savings)} · {disc.savingsPct}%
                      </span>
                    )}
                  </>
                ) : (
                  <p className="text-3xl mb-1">
                    {formatUSD(tier.monthly)}
                    <span className="text-sm text-[#F0F0F0]/60 ml-1">/mo</span>
                  </p>
                )}
                <ul className="text-sm text-[#F0F0F0]/70 my-6 space-y-1 flex-grow">
                  <li>{tier.records} records</li>
                  <li>{tier.systems} {tier.systems === "1" ? "system" : "systems"}</li>
                  <li>{tier.seats} {tier.seats === "1" ? "seat" : "seats"}</li>
                </ul>
                <button
                  type="button"
                  onClick={() => selectTier(tier.base)}
                  className="prague-btn w-full"
                >
                  <span className="a-btn-line" />
                  Select
                </button>
              </div>
            )
          })}
        </div>

        {/* Founder Pass side door */}
        <p className="text-sm text-[#F0F0F0]/70 mt-8">
          Building for the future? If you are a pre-revenue startup or FynyGryf portfolio company,{" "}
          <Link href="/founder-pass" className="underline" style={{ color: GOLD }}>
            apply for the Founder Pass
          </Link>
          .
        </p>
      </section>

      {/* ZONE B — INTERCEPTOR (waitlist) */}
      <InterceptorZone />

      {/* ZONE C — BOUNDARY (waitlist) */}
      <BoundaryZone />

      <div className="h-16" />
    </main>
  )
}

function InterceptorZone() {
  const [reserved, setReserved] = useState<string | null>(null)

  async function preorder(tier: (typeof INTERCEPTOR_TIERS)[number]) {
    const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(`${webhook}/interceptor-preorder`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan_code: tier.code, amount: 0, timestamp: new Date().toISOString() }),
        })
      } catch {
        /* optimistic — confirmation shown regardless */
      }
    }
    setReserved(tier.code)
  }

  return (
    <section className="px-6 lg:px-20 max-w-6xl mx-auto py-16 mt-8" style={{ borderTop: "1px solid #1A1A1A" }}>
      <h2 className="rtfct-display uppercase text-4xl mb-3">Interceptor</h2>
      <p className="text-[#F0F0F0] mb-4">Inference-time enforcement. Future state. Reserve now, at no charge.</p>
      <p className="text-sm text-[#F0F0F0]/70 max-w-3xl mb-8">
        Interceptor is in development and is not priced. Reserve against your tier today for priority activation; pricing is published at general availability. Cancel anytime.
      </p>

      {reserved && (
        <p className="mb-6 text-sm" style={{ color: "#CC5500" }}>
          Interceptor reserved. You are in the activation queue. No charge until go-live.
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left uppercase tracking-[0.1em] text-[#F0F0F0]/60 text-[12px]">
              <th className="py-3 pr-4">Tier</th>
              <th className="py-3 pr-4">Pricing</th>
              <th className="py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {INTERCEPTOR_TIERS.map((t) => (
              <tr key={t.code} style={{ borderTop: "1px solid #1A1A1A" }}>
                <td className="py-4 pr-4">{t.name}</td>
                <td className="py-4 pr-4 text-[#F0F0F0]/50">Announced at general availability</td>
                <td className="py-4">
                  <button
                    type="button"
                    onClick={() => preorder(t)}
                    disabled={reserved === t.code}
                    className="px-5 py-2 text-[12px] uppercase tracking-[0.1em] disabled:opacity-60"
                    style={{ border: `1px solid ${"#CC5500"}`, color: "#CC5500" }}
                  >
                    {reserved === t.code ? "Reserved" : "Reserve"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function BoundaryZone() {
  const [email, setEmail] = useState("")
  const [done, setDone] = useState(false)

  async function notify(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(`${webhook}/boundary-waitlist`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, product: "boundary", timestamp: new Date().toISOString() }),
        })
      } catch {
        /* optimistic */
      }
    }
    setDone(true)
  }

  return (
    <section className="px-6 lg:px-20 max-w-6xl mx-auto py-16" style={{ borderTop: "1px solid #1A1A1A" }}>
      <h2 className="rtfct-display uppercase text-4xl mb-3">Boundary</h2>
      <p className="text-[#F0F0F0] mb-4">The edge protocol. Mobile, IoT, and edge governance. Planned for 2027.</p>
      <p className="text-sm text-[#F0F0F0]/70 max-w-3xl mb-8">
        Boundary extends the rtfct standard to every edge node. Pricing is planned for general availability. Join the waitlist to lock in priority access.
      </p>

      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left uppercase tracking-[0.1em] text-[#F0F0F0]/60 text-[12px]">
              <th className="py-3 pr-4">Tier</th>
              <th className="py-3 pr-4">Base Price</th>
              <th className="py-3 pr-4">Per Device</th>
              <th className="py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {BOUNDARY_TIERS.map((t) => (
              <tr key={t.name} style={{ borderTop: "1px solid #1A1A1A" }}>
                <td className="py-4 pr-4">{t.name}</td>
                <td className="py-4 pr-4">{t.base}</td>
                <td className="py-4 pr-4">{t.perDevice}</td>
                <td className="py-4 text-[#F0F0F0]/50 text-[12px] uppercase tracking-[0.1em]">Notify Me</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {done ? (
        <p className="text-sm" style={{ color: "#C9A227" }}>
          Thank you. We will notify you when Boundary enters general availability.
        </p>
      ) : (
        <form onSubmit={notify} className="flex flex-col sm:flex-row gap-3 max-w-md">
          <input
            type="email"
            required
            placeholder="Work email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 bg-transparent text-white text-sm"
            style={{ border: "1px solid #1A1A1A" }}
          />
          <button
            type="submit"
            className="prague-btn"
          >
            <span className="a-btn-line" />
            Notify Me
          </button>
        </form>
      )}
    </section>
  )
}
