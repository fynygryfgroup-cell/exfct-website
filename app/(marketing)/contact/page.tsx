"use client"

import { useState, useRef, useEffect } from "react"

// Tertiary fallback when the same-origin webhook proxy (and thus the n8n
// Factory Relay) is unreachable. Configurable inbox — see PR notes.
const FALLBACK_EMAIL = "info@rtfct.io"

const PLAN_LABELS: Record<string, string> = {
  community_s: "Community S",
  community_m: "Community M",
  community_l: "Community L",
  forensic: "Forensic",
  fortress: "Fortress",
  sovereign: "Sovereign",
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan")
    if (!plan) return
    const label = PLAN_LABELS[plan]
    if (!label) return
    setFormData((prev) =>
      prev.message
        ? prev
        : { ...prev, message: `I'd like to begin onboarding for the ${label} tier.` }
    )
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    abortRef.current = new AbortController()
    const timeout = setTimeout(() => abortRef.current?.abort(), 10000)
    try {
      const res = await fetch("/api/webhook-proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: "rtfct-vanguard", source: "/contact", ...formData }),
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

  const fallbackMailto = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(
    "RTFCT — Contact",
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nOrganization: ${formData.org}\nEmail: ${formData.email}\n\n${formData.message}`,
  )}`

  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      {/* SECTION 1: HERO */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-6">
            CONTACT
          </p>
          <h1 className="font-montserrat text-5xl lg:text-7xl font-light mb-6 leading-tight">
            Begin the conversation.
          </h1>
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            RTFCT is not for everyone. If you believe your organization needs structural AI coverage, we want to hear from you.
          </p>
        </div>
      </section>

      {/* SECTION 2: CONTACT FORM */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
                SEND A MESSAGE
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
                Direct transmission
              </h2>
              <p className="text-prague-bone/60 mb-8">
                We do not have a sales team. We do not do demos. We have conversations about mutual fit and shared commitment to structural AI coverage.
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
                  disabled={status === "submitting"}
                  className="border border-prague-gold bg-transparent px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "submitting" ? "TRANSMITTING..." : "SEND MESSAGE →"}
                </button>

                {status === "success" && (
                  <p className="font-montserrat text-sm text-prague-gold">Message transmitted.</p>
                )}
                {status === "error" && (
                  <div className="border-l border-prague-gold pl-3 space-y-1">
                    <p className="font-montserrat text-sm text-prague-bone">
                      Relay unreachable — your message was not sent automatically.
                    </p>
                    <p className="font-montserrat text-sm text-prague-bone/60">
                      Please try again, or email us directly at{" "}
                      <a href={fallbackMailto} className="text-prague-gold underline underline-offset-4 hover:brightness-110">
                        {FALLBACK_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </div>

            <div className="space-y-8">
              {/* SOVEREIGN VAULT ONBOARDING */}
              <div className="border border-prague-gold p-8">
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
                  PRIMARY CONTACT
                </p>
                <h3 className="font-montserrat text-2xl font-light mb-4">Begin onboarding</h3>
                <p className="text-prague-bone/60 mb-6">
                  Every tier onboards directly through pricing — no sales call required. Community and Forensic are self-service. Sovereign and Fortress include an architecture review. The Interceptor pre-order (deploys Q4 2026) is available to existing customers.
                </p>
                <a
                  href="/pricing"
                  className="inline-block border border-prague-gold bg-transparent px-8 py-3 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5"
                >
                  BEGIN ONBOARDING →
                </a>
              </div>

              {/* VANGUARD APPLICATION */}
              <div className="border border-prague-slate p-8">
                <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
                  VANGUARD PROGRAM
                </p>
                <h3 className="font-montserrat text-2xl font-light mb-4">Vanguard Cohort application</h3>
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
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            READY TO BEGIN
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            The conversation starts here.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Whether you are ready for Sovereign onboarding, interested in the Vanguard Cohort, or just have questions, we are ready to talk.
          </p>
          <a
            href="/pricing"
            className="inline-block border border-prague-gold bg-transparent px-10 py-4 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5"
          >
            VIEW PRICING →
          </a>
        </div>
      </section>
    </main>
  )
}
