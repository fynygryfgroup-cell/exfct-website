"use client"

import { useState } from "react"

const GOLD = "#C9A227"

const JOB_TITLES = ["Legal", "Compliance", "Engineering", "Executive", "Other"]

const inputClass = "w-full px-4 py-3 bg-transparent text-white text-sm focus:outline-none"
const inputStyle = { border: "1px solid #1A1A1A" }
const labelClass = "block text-[12px] uppercase tracking-[0.1em] mb-2"

export default function WhiteLabelPage() {
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    company: "",
    email: "",
    firstName: "",
    lastName: "",
    jobTitle: "",
    volume: "",
    useCase: "",
  })

  function onChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(`${webhook}/white-label`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, timestamp: new Date().toISOString() }),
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
        <h1 className="rtfct-display uppercase text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.05] mb-3">
          Become a Partner
        </h1>
        <p className="text-[#F0F0F0] mb-10">Cooperative distribution. Your brand. Our process.</p>

        {done ? (
          <div className="p-8" style={{ background: "#0A0A1A", border: `1px solid ${GOLD}` }}>
            <p className="text-sm text-[#F0F0F0]/90">Our partner team will contact you within 48 hours.</p>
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
                <label className={labelClass} style={{ color: GOLD }}>Estimated Monthly Volume</label>
                <input type="number" name="volume" value={form.volume} onChange={onChange} className={inputClass} style={inputStyle} />
              </div>
            </div>
            <div>
              <label className={labelClass} style={{ color: GOLD }}>Use Case</label>
              <textarea name="useCase" rows={4} value={form.useCase} onChange={onChange} className={`${inputClass} resize-none`} style={inputStyle} />
            </div>
            <button type="submit" className="w-full md:max-w-[320px] py-3 text-[13px] uppercase tracking-[0.05em]" style={{ background: GOLD, color: "#050505" }}>
              Become a Partner
            </button>
          </form>
        )}
      </section>
      <div className="h-16" />
    </main>
  )
}
