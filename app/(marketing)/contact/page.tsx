"use client"

import { useState, useRef } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "disabled">("idle")
  const abortRef = useRef<AbortController | null>(null)

  const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!webhookUrl) {
      setStatus("disabled")
      return
    }
    setStatus("submitting")
    abortRef.current = new AbortController()
    const timeout = setTimeout(() => abortRef.current?.abort(), 10000)
    try {
      const res = await fetch(`${webhookUrl}/rtfct-contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: abortRef.current.signal,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      clearTimeout(timeout)
      setStatus("success")
      setFormData({ name: "", email: "", org: "", message: "" })
    } catch {
      clearTimeout(timeout)
      setStatus("error")
    }
  }

  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      {/* SECTION 1: HERO */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-6">
            CONTACT
          </p>
          <h1 className="font-montserrat text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            Begin the Conversation.
          </h1>
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            RTFCT is not for everyone. If you believe your organization needs structural AI compliance, we want to hear from you.
          </p>
        </div>
      </section>

      {/* SECTION 2: CONTACT FORM */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
                SEND A MESSAGE
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 leading-tight">
                Direct Transmission
              </h2>
              <p className="text-prague-bone/60 mb-8">
                We do not have a sales team. We do not do demos. We have conversations about mutual fit and shared commitment to structural AI compliance.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Organization
                  </label>
                  <input
                    type="text"
                    name="org"
                    required
                    value={formData.org}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting" || !webhookUrl}
                  title={!webhookUrl ? "Factory relay not configured" : undefined}
                  className="px-8 py-3 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? "TRANSMITTING..." : "SEND MESSAGE →"}
                </button>

                {status === "success" && (
                  <p className="font-montserrat text-sm text-prague-gold">Message transmitted.</p>
                )}
                {status === "error" && (
                  <p className="font-montserrat text-sm text-red-400">Relay offline. Try again.</p>
                )}
                {status === "disabled" && (
                  <p className="font-montserrat text-sm text-prague-bone/40">Factory relay not configured.</p>
                )}
              </form>
            </div>

            <div className="space-y-8">
              {/* SOVEREIGN VAULT ONBOARDING */}
              <div className="border border-prague-gold p-8">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
                  PRIMARY CONTACT
                </p>
                <h3 className="font-montserrat text-2xl font-normal mb-4">Sovereign Vault Onboarding</h3>
                <p className="text-prague-bone/60 mb-6">
                  This is the only way to begin using RTFCT Interceptor. It includes technical review, architecture assessment, and mutual fit evaluation.
                </p>
                <a
                  href="/vanguard"
                  className="inline-block px-8 py-3 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-medium"
                >
                  BEGIN ONBOARDING →
                </a>
              </div>

              {/* VANGUARD APPLICATION */}
              <div className="border border-prague-slate p-8">
                <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
                  VANGUARD PROGRAM
                </p>
                <h3 className="font-montserrat text-2xl font-normal mb-4">Vanguard Cohort Application</h3>
                <p className="text-prague-bone/60 mb-6">
                  The Vanguard Cohort is a closed consortium of seven General Counsels and CISOs who co-develop the Interceptor roadmap. Five seats remain.
                </p>
                <a
                  href="/vanguard"
                  className="inline-block px-8 py-3 border border-prague-slate text-prague-gold hover:bg-prague-slate/20 transition-colors duration-300 font-montserrat text-sm tracking-wider uppercase"
                >
                  APPLY FOR VANGUARD →
                </a>
              </div>

              {/* GENERAL INQUIRIES */}
              <div className="grid grid-cols-1 gap-4">
                {[
                  { label: "PRESS", email: "press@rtfct.io" },
                  { label: "PARTNERSHIPS", email: "partners@rtfct.io" },
                  { label: "GENERAL", email: "info@rtfct.io" },
                ].map((item, i) => (
                  <div key={i} className="border border-prague-slate/40 p-4 flex items-center justify-between">
                    <span className="text-prague-gold font-montserrat text-xs tracking-wider uppercase">
                      {item.label}
                    </span>
                    <span className="font-montserrat text-sm text-prague-bone/40">{item.email}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CTA */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
            READY TO BEGIN
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            The Conversation Starts Here.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Whether you are ready for Sovereign Vault onboarding, interested in the Vanguard Cohort, or just have questions, we are ready to talk.
          </p>
          <a
            href="/pricing"
            className="inline-block px-10 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-medium"
          >
            VIEW PRICING →
          </a>
        </div>
      </section>
    </main>
  )
}
