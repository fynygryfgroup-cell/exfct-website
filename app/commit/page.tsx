"use client"

import { Suspense, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  resolvePlan,
  formatUSD,
  LS_SELECTED_PLAN,
  LS_BILLING_INTERVAL,
  type ResolvedPlan,
} from "@/lib/plans"

const GOLD = "#C9A227"

const JOB_TITLES = ["Legal", "Compliance", "Engineering", "Executive", "Other"]
const USE_CASES = ["AI Governance", "Regulatory Compliance", "Risk Management", "Other"]
const JURISDICTIONS = ["United States", "European Union", "United Kingdom", "Global"]

const inputClass = "w-full px-4 py-3 bg-transparent text-white text-sm focus:outline-none"
const inputStyle = { border: "1px solid #1A1A1A" }
const labelClass = "block text-[12px] uppercase tracking-[0.1em] mb-2"

function CommitFlow() {
  const router = useRouter()
  const params = useSearchParams()
  const [plan, setPlan] = useState<ResolvedPlan | null>(null)
  const [ready, setReady] = useState(false)

  // Resolve the plan from ?plan= or localStorage, applying the spec state rules.
  useEffect(() => {
    const urlCode = params.get("plan")
    if (urlCode) {
      const resolved = resolvePlan(urlCode)
      if (!resolved) {
        router.replace("/plans")
        return
      }
      try {
        localStorage.setItem(LS_SELECTED_PLAN, resolved.code)
        localStorage.setItem(LS_BILLING_INTERVAL, resolved.interval)
      } catch {
        /* ignore */
      }
      setPlan(resolved)
      setReady(true)
      return
    }
    let stored: string | null = null
    try {
      stored = localStorage.getItem(LS_SELECTED_PLAN)
    } catch {
      /* ignore */
    }
    const resolved = resolvePlan(stored)
    if (!resolved) {
      router.replace("/plans")
      return
    }
    setPlan(resolved)
    setReady(true)
  }, [params, router])

  const [form, setForm] = useState({
    company: "",
    email: "",
    firstName: "",
    lastName: "",
    jobTitle: "",
    useCase: "",
    teamSize: "",
    jurisdiction: "",
  })

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!plan) return
    // Same-origin checkout API (CSP `connect-src 'self'`). Forwards to the n8n
    // provisioning workflow server-side and, when Lago is configured, registers
    // the subscription. Best-effort: the processing page shows progress either way.
    try {
      await fetch("/api/commit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan_code: plan.code, ...form }),
      })
    } catch {
      /* provisioning signal is best-effort; processing page also polls */
    }
    try {
      localStorage.removeItem(LS_SELECTED_PLAN)
      localStorage.removeItem(LS_BILLING_INTERVAL)
    } catch {
      /* ignore */
    }
    router.push("/commit/processing")
  }

  if (!ready || !plan) return <CommitSkeleton />

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <section className="px-6 lg:px-20 pt-16 pb-8 max-w-3xl mx-auto">
        <h1 className="rtfct-display uppercase text-[clamp(2.5rem,6vw,4rem)] leading-[1.05] mb-8">Commit</h1>

        {/* Plan summary card (locked at top). */}
        <div className="p-6 mb-12" style={{ background: "#0A0A1A", border: "1px solid #1A1A1A" }}>
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-xl uppercase tracking-[0.05em]">{plan.name}</span>
            <span className="text-2xl" style={{ color: GOLD }}>
              {formatUSD(plan.amount)}
              <span className="text-sm text-[#F0F0F0]/60 ml-1">/{plan.interval === "yearly" ? "yr" : "mo"}</span>
            </span>
          </div>
          <p className="text-sm text-[#F0F0F0]/70">Included volume: {plan.records} records</p>
          <p className="text-xs text-[#F0F0F0]/50 mt-1">Lago plan code: {plan.code}</p>
          <Link href="/plans" className="inline-block mt-4 text-sm underline" style={{ color: GOLD }}>
            Change plan
          </Link>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Company Name</label>
              <input name="company" required value={form.company} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Work Email</label>
              <input type="email" name="email" required value={form.email} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>First Name</label>
              <input name="firstName" required value={form.firstName} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Last Name</label>
              <input name="lastName" required value={form.lastName} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Job Title</label>
              <select name="jobTitle" value={form.jobTitle} onChange={onChange} className={inputClass} style={inputStyle}>
                <option value="" className="bg-[#050505]">Select</option>
                {JOB_TITLES.map((v) => <option key={v} value={v} className="bg-[#050505]">{v}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Use Case</label>
              <select name="useCase" value={form.useCase} onChange={onChange} className={inputClass} style={inputStyle}>
                <option value="" className="bg-[#050505]">Select</option>
                {USE_CASES.map((v) => <option key={v} value={v} className="bg-[#050505]">{v}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Team Size</label>
              <input type="number" name="teamSize" value={form.teamSize} onChange={onChange} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Jurisdiction</label>
              <select name="jurisdiction" value={form.jurisdiction} onChange={onChange} className={inputClass} style={inputStyle}>
                <option value="" className="bg-[#050505]">Select</option>
                {JURISDICTIONS.map((v) => <option key={v} value={v} className="bg-[#050505]">{v}</option>)}
              </select>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full md:max-w-[320px] py-3 text-[13px] uppercase tracking-[0.05em]"
              style={{ background: GOLD, color: "#050505" }}
            >
              Commit
            </button>
            <p className="text-[12px] text-[#F0F0F0] mt-4">
              By committing, you agree to our{" "}
              <Link href="/legal/terms" className="underline" style={{ color: GOLD }}>Terms</Link> and{" "}
              <Link href="/legal/cancellation" className="underline" style={{ color: GOLD }}>Cancellation</Link> policies.
            </p>
          </div>
        </form>
      </section>
      <div className="h-16" />
    </main>
  )
}

function CommitSkeleton() {
  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat" aria-busy="true">
      <section className="px-6 lg:px-20 pt-16 pb-8 max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <span
            className="inline-block w-6 h-6 rounded-full animate-spin"
            style={{ border: "2px solid #1A1A1A", borderTopColor: GOLD }}
          />
          <span className="rtfct-display uppercase tracking-[0.35em] text-2xl" style={{ color: GOLD }}>
            RTFCT
          </span>
        </div>

        {/* Plan summary placeholder */}
        <div className="p-6 mb-12 animate-pulse" style={{ background: "#0A0A1A", border: "1px solid #1A1A1A" }}>
          <div className="flex items-baseline justify-between mb-3">
            <span className="h-5 w-40 inline-block" style={{ background: "#1A1A1A" }} />
            <span className="h-6 w-28 inline-block" style={{ background: "#1A1A1A" }} />
          </div>
          <span className="h-3 w-52 inline-block mt-2" style={{ background: "#1A1A1A" }} />
        </div>

        {/* Form field placeholders */}
        <div className="grid md:grid-cols-2 gap-6 animate-pulse">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <span className="h-3 w-24 inline-block mb-2" style={{ background: "#1A1A1A" }} />
              <div className="h-11 w-full" style={{ border: "1px solid #1A1A1A" }} />
            </div>
          ))}
        </div>
        <div className="h-11 w-full md:max-w-[320px] mt-6 animate-pulse" style={{ background: "#1A1A1A" }} />
      </section>
    </main>
  )
}

export default function CommitPage() {
  return (
    <Suspense fallback={<CommitSkeleton />}>
      <CommitFlow />
    </Suspense>
  )
}
