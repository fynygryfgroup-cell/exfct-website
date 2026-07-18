"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { LS_PARTNER_REF } from "@/lib/plans"

const GOLD = "#C9A227"

const JOB_TITLES = ["Legal", "Compliance", "Engineering", "Executive", "Other"]
const USE_CASES = ["AI Governance", "Regulatory Compliance", "Risk Management", "Other"]
const JURISDICTIONS = ["United States", "European Union", "United Kingdom", "Global"]
const REVENUE = ["Pre-revenue", "<$1M ARR", "$1M-$5M ARR", "$5M+"]

const inputClass = "w-full px-4 py-3 bg-transparent text-white text-sm focus:outline-none"
const inputStyle = { border: "1px solid #1A1A1A" }
const labelClass = "block text-[12px] uppercase tracking-[0.1em] mb-2"

function FounderPassForm() {
  const params = useSearchParams()
  const [ref, setRef] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    company: "",
    email: "",
    firstName: "",
    lastName: "",
    jobTitle: "",
    useCase: "",
    teamSize: "",
    jurisdiction: "",
    revenue: "",
    portfolio: false,
    heardFrom: "",
  })

  // Capture partner referral (?ref) and persist per spec §IX.
  useEffect(() => {
    const urlRef = params.get("ref")
    let stored: string | null = null
    try {
      if (urlRef) localStorage.setItem(LS_PARTNER_REF, urlRef)
      stored = localStorage.getItem(LS_PARTNER_REF)
    } catch {
      /* ignore */
    }
    setRef(urlRef ?? stored)
  }, [params])

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const t = e.target
    if (t instanceof HTMLInputElement && t.type === "checkbox") {
      setForm((prev) => ({ ...prev, [t.name]: t.checked }))
    } else {
      setForm((prev) => ({ ...prev, [t.name]: t.value }))
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(`${webhook}/founder-pass`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            plan_code: "founder_pass_monthly",
            deferred_plan_code: "interceptor_founder",
            ref,
            ...form,
            timestamp: new Date().toISOString(),
          }),
        })
      } catch {
        /* optimistic */
      }
    }
    setDone(true)
  }

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <section className="px-6 lg:px-20 pt-16 pb-8 max-w-3xl mx-auto">
        <h1 className="rtfct-display uppercase text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.05] mb-4">
          Founder Pass
        </h1>
        <p className="text-[#F0F0F0] mb-2">
          Core (RECORD) free immediately. Interceptor free, deferred until the Sovereign Gate unlocks.
        </p>
        <p className="text-sm text-[#F0F0F0]/60 mb-10">
          For pre-revenue startups and FynyGryf portfolio companies.
          {ref ? ` Referral: ${ref}.` : ""}
        </p>

        {done ? (
          <div className="p-8" style={{ background: "#0A0A1A", border: `1px solid ${GOLD}` }}>
            <p className="text-lg" style={{ color: GOLD }}>Founder Pass activated.</p>
            <p className="text-sm text-[#F0F0F0]/80 mt-3">
              Interceptor access will unlock when the Sovereign Gate opens (5 Sovereign Vault clients).
            </p>
          </div>
        ) : (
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
              <div>
                <label className={labelClass} style={{ color: GOLD }}>Revenue Verification</label>
                <select name="revenue" value={form.revenue} onChange={onChange} className={inputClass} style={inputStyle}>
                  <option value="" className="bg-[#050505]">Select</option>
                  {REVENUE.map((v) => <option key={v} value={v} className="bg-[#050505]">{v}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} style={{ color: GOLD }}>How did you hear about us?</label>
                <input name="heardFrom" value={form.heardFrom} onChange={onChange} className={inputClass} style={inputStyle} />
              </div>
            </div>

            <label className="flex items-center gap-3 cursor-pointer select-none text-sm">
              <input type="checkbox" name="portfolio" checked={form.portfolio} onChange={onChange} className="h-4 w-4" style={{ accentColor: GOLD }} />
              FynyGryf portfolio company
            </label>

            <button type="submit" className="w-full md:max-w-[320px] py-3 text-[13px] uppercase tracking-[0.05em]" style={{ background: GOLD, color: "#050505" }}>
              Apply for Founder Pass
            </button>
          </form>
        )}
      </section>
      <div className="h-16" />
    </main>
  )
}

export default function FounderPassPage() {
  return (
    <Suspense fallback={null}>
      <FounderPassForm />
    </Suspense>
  )
}
