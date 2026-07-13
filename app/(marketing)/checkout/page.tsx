"use client"

import { Suspense, useState, useRef } from "react"
import { useSearchParams } from "next/navigation"

const PLAN_DETAILS: Record<string, { tier: string; yearlyPrice: string; monthlyPrice: string; description: string }> = {
  community_s: { tier: "Community S", yearlyPrice: "$24,000", monthlyPrice: "$2,400", description: "Entry-level structural coverage for teams beginning their AI governance journey." },
  community_m: { tier: "Community M", yearlyPrice: "$48,000", monthlyPrice: "$4,800", description: "Mid-tier coverage infrastructure for growing AI deployments." },
  community_l: { tier: "Community L", yearlyPrice: "$72,000", monthlyPrice: "$7,200", description: "Full-scale community coverage for organizations with significant AI footprint." },
  forensic: { tier: "Forensic", yearlyPrice: "$120,000", monthlyPrice: "$12,000", description: "Enhanced evidentiary capabilities with court-ready forensic artifact generation." },
  fortress: { tier: "Fortress", yearlyPrice: "$180,000", monthlyPrice: "$18,000", description: "Dedicated single-tenant nodes with custom retention and support commitments." },
  sovereign: { tier: "Sovereign", yearlyPrice: "$250,000", monthlyPrice: "$25,000", description: "Sovereign infrastructure with full residency control and Sub-Vault licensing." },
}

const STAGE_LABELS = ["SELECT TIER", "ORGANIZATION PROFILE", "TREASURY ROUTING", "MSA EXECUTION"]

const VERTICALS = ["Financial services", "Healthcare", "Legal", "Government", "Enterprise/SMB", "Non-Profit"]
const BUDGETS = ["<$50k", "$50k-$250k", "$250k-$1M", "$1M+"]

const inputClass =
  "w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
const labelClass =
  "block font-montserrat text-xs text-prague-gold tracking-wider uppercase mb-2"

function StageIndicator({ currentStage }: { currentStage: number }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 lg:gap-4">
      {STAGE_LABELS.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <div className={`w-8 h-8 flex items-center justify-center border text-sm font-montserrat ${i < currentStage ? "border-prague-gold text-prague-gold" : i === currentStage ? "border-prague-gold text-prague-gold" : "border-prague-slate/40 text-prague-bone/40"}`}>
            {i < currentStage ? "✓" : i + 1}
          </div>
          <span className={`font-montserrat text-[10px] lg:text-xs tracking-wider uppercase ${i <= currentStage ? "text-prague-gold" : "text-prague-bone/40"}`}>{label}</span>
          {i < STAGE_LABELS.length - 1 && <div className={`hidden lg:block w-8 h-px ${i < currentStage ? "bg-prague-gold" : "bg-prague-slate/40"}`} />}
        </div>
      ))}
    </div>
  )
}

function PlanCard({ code, plan, selected, billingPeriod, onSelect }: { code: string; plan: typeof PLAN_DETAILS[string]; selected: boolean; billingPeriod: "yearly" | "monthly"; onSelect: (code: string) => void }) {
  return (
    <div className={`border p-8 cursor-pointer transition-colors duration-300 ${selected ? "border-prague-gold" : "border-prague-gold/20 hover:border-prague-gold/50"}`} onClick={() => onSelect(code)}>
      <h3 className="font-montserrat text-2xl font-light mb-2">{plan.tier}</h3>
      <p className="font-montserrat text-3xl font-light mb-1">
        {billingPeriod === "yearly" ? plan.yearlyPrice : plan.monthlyPrice}
        <span className="text-base text-prague-bone/50 ml-1">/ {billingPeriod === "yearly" ? "yr" : "mo"}</span>
      </p>
      <p className="text-sm text-prague-bone/50 mb-6">{plan.description}</p>
      <button onClick={(e) => { e.stopPropagation(); onSelect(code) }} className="w-full border border-prague-gold text-prague-gold hover:bg-prague-gold/5 px-6 py-3 font-montserrat text-sm uppercase tracking-wider transition-colors">
        {selected ? "SELECTED" : "SELECT"}
      </button>
    </div>
  )
}

function TreasuryStage({ planCode, billingPeriod, organization, email }: { planCode: string; billingPeriod: "yearly" | "monthly"; organization: string; email: string }) {
  const plan = PLAN_DETAILS[planCode]
  const amount = billingPeriod === "yearly" ? plan?.yearlyPrice : plan?.monthlyPrice
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border border-prague-gold/20 p-8">
        <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">INVOICE SUMMARY</p>
        <div className="flex items-baseline justify-between mb-4">
          <span className="font-montserrat text-xl font-light">{plan?.tier}</span>
          <span className="font-montserrat text-3xl font-light text-prague-gold">{amount}</span>
        </div>
        <p className="text-sm text-prague-bone/50">Billing period: {billingPeriod}</p>
        <p className="text-sm text-prague-bone/50 mt-2">Organization: {organization}</p>
        <p className="text-xs text-prague-gold mt-4">36-month minimum commitment. Monthly billing is a payment convenience, not a cancellation option.</p>
      </div>

      <div className="border border-prague-gold/20 p-8">
        <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">WIRE INSTRUCTIONS</p>
        <div className="space-y-4 font-montserrat text-sm text-prague-bone/70">
          <p>Upon invoice generation, wire instructions will be transmitted via secure email to {email || "the primary contact"}.</p>
          <p className="text-prague-gold">Your invoice will be generated via Lago and dispatched by the Treasury automation layer.</p>
        </div>
      </div>
    </div>
  )
}

function CheckoutFlow() {
  const searchParams = useSearchParams()
  const preselectedPlan = searchParams.get("plan") ?? ""
  const [stage, setStage] = useState(preselectedPlan ? 1 : 0)
  const [plan, setPlan] = useState(preselectedPlan)
  const [billingPeriod, setBillingPeriod] = useState<"yearly" | "monthly">("yearly")
  const [formData, setFormData] = useState({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    vertical: "",
    budget: "",
    message: "",
    agreedMsa: false,
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const abortRef = useRef<AbortController | null>(null)

  const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const target = e.target
    if (target.type === "checkbox") {
      setFormData((prev) => ({ ...prev, [target.name]: (target as HTMLInputElement).checked }))
    } else {
      setFormData((prev) => ({ ...prev, [target.name]: target.value }))
    }
  }

  async function submitInvoice() {
    if (!webhookUrl) return
    setStatus("submitting")
    abortRef.current = new AbortController()
    const timeout = setTimeout(() => abortRef.current?.abort(), 15000)
    try {
      const res = await fetch(`${webhookUrl}/rtfct-checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-RTFCT-Source": "rtfct-website-checkout" },
        body: JSON.stringify({
          source: "rtfct-website-checkout",
          stage: "treasury",
          timestamp: new Date().toISOString(),
          plan,
          billingPeriod,
          formData,
        }),
        signal: abortRef.current.signal,
      })
      clearTimeout(timeout)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus("success")
      setStage(3)
    } catch {
      clearTimeout(timeout)
      setStatus("error")
    }
  }

  async function executeMsa() {
    if (!webhookUrl) return
    setStatus("submitting")
    abortRef.current = new AbortController()
    const timeout = setTimeout(() => abortRef.current?.abort(), 15000)
    try {
      const res = await fetch(`${webhookUrl}/rtfct-msa-execution`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-RTFCT-Source": "rtfct-website-checkout" },
        body: JSON.stringify({
          source: "rtfct-website-checkout",
          stage: "msa",
          timestamp: new Date().toISOString(),
          plan,
          billingPeriod,
          formData,
        }),
        signal: abortRef.current.signal,
      })
      clearTimeout(timeout)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus("success")
    } catch {
      clearTimeout(timeout)
      setStatus("error")
    }
  }

  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      <section className="min-h-[40vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-6">
            SOVEREIGN ONBOARDING
          </p>
          <h1 className="font-montserrat text-5xl lg:text-6xl font-light mb-12 leading-tight">
            Institutional commitment flow.
          </h1>
          <StageIndicator currentStage={stage} />
        </div>
      </section>

      {/* STAGE 0: SELECT TIER */}
      {stage === 0 && (
        <section className="py-20 px-8 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center mb-16">
              <p className="font-montserrat text-sm text-prague-bronze tracking-wider uppercase mb-6">SELECT TIER</p>
              <div className="flex items-center gap-4">
                <button onClick={() => setBillingPeriod("monthly")} className={`font-montserrat font-light text-sm tracking-[0.1em] uppercase px-4 py-2 transition-colors duration-200 ${billingPeriod === "monthly" ? "text-prague-gold border-b-2 border-prague-gold" : "text-prague-bone/50 hover:text-prague-bone/70"}`}>Monthly</button>
                <button onClick={() => setBillingPeriod("yearly")} className={`font-montserrat font-light text-sm tracking-[0.1em] uppercase px-4 py-2 transition-colors duration-200 ${billingPeriod === "yearly" ? "text-prague-gold border-b-2 border-prague-gold" : "text-prague-bone/50 hover:text-prague-bone/70"}`}>Yearly</button>
              </div>
              <p className="mt-6 font-montserrat text-xs font-light text-prague-gold text-center max-w-2xl">
                36-month minimum commitment. Monthly billing is a payment convenience, not a cancellation option.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(PLAN_DETAILS).map(([code, p]) => (
                <PlanCard key={code} code={code} plan={p} selected={plan === code} billingPeriod={billingPeriod} onSelect={(c) => { setPlan(c); setStage(1) }} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* STAGE 1: ORGANIZATION PROFILE */}
      {stage === 1 && (
        <section className="py-20 px-8 lg:px-20">
          <div className="max-w-3xl mx-auto">
            <p className="font-montserrat text-sm text-prague-bronze tracking-wider uppercase mb-6 text-center">ORGANIZATION PROFILE</p>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Organization</label>
                  <input type="text" name="organization" required value={formData.organization} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Email</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone</label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className={inputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Primary Vertical</label>
                <select name="vertical" required value={formData.vertical} onChange={handleChange} className={inputClass}>
                  <option value="" disabled className="bg-prague-obsidian">Select a vertical</option>
                  {VERTICALS.map((v) => <option key={v} value={v} className="bg-prague-obsidian">{v}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Annual Budget Range</label>
                <select name="budget" required value={formData.budget} onChange={handleChange} className={inputClass}>
                  <option value="" disabled className="bg-prague-obsidian">Select a range</option>
                  {BUDGETS.map((b) => <option key={b} value={b} className="bg-prague-obsidian">{b}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Message</label>
                <textarea name="message" rows={4} value={formData.message} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Additional context or requirements..." />
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStage(0)} className="border border-prague-slate/40 px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-bone/70 transition-colors duration-300 hover:border-prague-gold hover:text-prague-gold">BACK</button>
                <button onClick={() => setStage(2)} disabled={!formData.fullName || !formData.organization || !formData.email || !formData.phone || !formData.vertical || !formData.budget} className="border border-prague-gold bg-transparent px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5 disabled:opacity-50 disabled:cursor-not-allowed">CONTINUE →</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* STAGE 2: TREASURY ROUTING */}
      {stage === 2 && (
        <section className="py-20 px-8 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <p className="font-montserrat text-sm text-prague-bronze tracking-wider uppercase mb-6 text-center">TREASURY ROUTING</p>
            <TreasuryStage planCode={plan} billingPeriod={billingPeriod} organization={formData.organization} email={formData.email} />
            <div className="mt-8 flex flex-col items-center gap-4">
              {status === "success" && <p className="text-prague-gold font-montserrat text-sm">Invoice request transmitted.</p>}
              {status === "error" && <p className="text-prague-bone font-montserrat text-sm">ERROR · Treasury relay offline.</p>}
              <div className="flex gap-4">
                <button onClick={() => setStage(1)} className="border border-prague-slate/40 px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-bone/70 transition-colors duration-300 hover:border-prague-gold hover:text-prague-gold">BACK</button>
                <button onClick={submitInvoice} disabled={status === "submitting" || !webhookUrl} className="border border-prague-gold bg-transparent px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5 disabled:opacity-50 disabled:cursor-not-allowed">
                  {status === "submitting" ? "TRANSMITTING..." : "GENERATE INVOICE & PROCEED →"}
                </button>
              </div>
              {!webhookUrl && <p className="font-montserrat text-xs text-prague-bone/40">Treasury relay not configured.</p>}
            </div>
          </div>
        </section>
      )}

      {/* STAGE 3: MSA EXECUTION */}
      {stage === 3 && (
        <section className="py-20 px-8 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <p className="font-montserrat text-sm text-prague-bronze tracking-wider uppercase mb-6 text-center">MSA EXECUTION</p>
            <div className="border border-prague-gold/20 p-8 mb-8">
              <p className="text-prague-bone/70 mb-4">
                By executing this agreement, you agree to the terms of the Civitas LLC Master Services Agreement v2.6, including the 1,095-day retention anchor, sovereign data portability, and all applicable vertical substrate schedules.
              </p>
              <p className="text-prague-bone/70 mb-4">
                A copy of the full MSA is available at <a href="/msa" target="_blank" className="text-prague-gold underline">/msa</a>. Execution is binding and initiates the onboarding sequence.
              </p>
              <label className="flex items-center gap-4 cursor-pointer select-none">
                <input type="checkbox" name="agreedMsa" checked={formData.agreedMsa} onChange={handleChange} className="h-4 w-4 accent-prague-gold" />
                <span className="font-montserrat text-sm tracking-wider uppercase">I agree to execute the MSA and initiate onboarding.</span>
              </label>
            </div>
            <div className="flex flex-col items-center gap-4">
              {status === "success" && (
                <div className="border border-prague-gold p-10 text-center">
                  <p className="text-prague-gold font-montserrat text-2xl font-light tracking-wider uppercase mb-4">ONBOARDING INITIATED.</p>
                  <p className="text-prague-bone/60 mb-8">Your MSA is executed and your invoice is in generation. The RTFCT team will contact you within one business day to finalize Sub-Vault provisioning.</p>
                  <a href="/" className="inline-block border border-prague-gold bg-transparent px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5">RETURN TO BASE →</a>
                </div>
              )}
              {status === "error" && <p className="text-prague-bone font-montserrat text-sm">ERROR · Execution relay offline.</p>}
              {status !== "success" && (
                <div className="flex gap-4">
                  <button onClick={() => setStage(2)} className="border border-prague-slate/40 px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-bone/70 transition-colors duration-300 hover:border-prague-gold hover:text-prague-gold">BACK</button>
                  <button onClick={executeMsa} disabled={status === "submitting" || !formData.agreedMsa || !webhookUrl} className="border border-prague-gold bg-transparent px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5 disabled:opacity-50 disabled:cursor-not-allowed">
                    {status === "submitting" ? "EXECUTING..." : "EXECUTE MSA & COMPLETE →"}
                  </button>
                </div>
              )}
              {!webhookUrl && status !== "success" && <p className="font-montserrat text-xs text-prague-bone/40">Execution relay not configured.</p>}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutFlow />
    </Suspense>
  )
}
