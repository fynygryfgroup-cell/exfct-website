"use client"

import { useState, useRef } from "react"

export default function VanguardPage() {
  const [formData, setFormData] = useState({
    orgName: "",
    contactName: "",
    email: "",
    role: "",
    useCase: "",
    estimatedRecordsPerMonth: "",
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "disabled">("idle")
  const abortRef = useRef<AbortController | null>(null)

  const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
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
      const res = await fetch(`${webhookUrl}/rtfct-vanguard`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: abortRef.current.signal,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      clearTimeout(timeout)
      setStatus("success")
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
            THE VANGUARD
          </p>
          <h1 className="font-montserrat text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            Seven Seats. Direct Influence. Closed Application.
          </h1>
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            The Vanguard Cohort is not an early access program. It is a governing consortium that actively co-develops the Interceptor roadmap.
          </p>
        </div>
      </section>

      {/* SECTION 2: WHAT IS THE VANGUARD */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
                WHAT IS THE VANGUARD
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 leading-tight">
                A Governing Consortium, Not an Early Access Program.
              </h2>
              <p className="text-prague-bone/60 mb-8">
                The Vanguard Cohort consists of seven General Counsels and CISOs from organizations that understand the existential stakes of AI compliance. They are not beta testers. They are co-architects.
              </p>
            </div>
            <div className="space-y-8">
              {[
                {
                  label: "DIRECT ROADMAP INFLUENCE",
                  desc: "Vanguard members don't just provide feedback. They actively shape the Interceptor roadmap based on their front-line experience with enterprise AI breach attempts and regulatory exposure.",
                },
                {
                  label: "INTELLIGENCE EXCHANGE",
                  desc: "Anonymized cross-industry threat briefings every four months. Members brief us on emerging threats. We brief members on how we're addressing them. The loop is closed.",
                },
                {
                  label: "DESIGN PARTNERSHIPS",
                  desc: "Select members co-develop custom evaluation logic: sector-specific demographic bias rulesets, proprietary risk matrix alignment, and evaluation criteria built to your jurisdiction and tolerance thresholds.",
                },
              ].map((item, i) => (
                <div key={i}>
                  <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">
                    {item.label}
                  </p>
                  <p className="text-prague-bone/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VANGUARD STRUCTURE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            CONSORTIUM STRUCTURE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            How the Vanguard Operates.
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "07", label: "FOUNDING SEATS", desc: "Maximum of seven General Counsels and CISOs. Each seat represents one organization. No more will be added." },
              { num: "SV", label: "SOVEREIGN VAULT REQUIRED", desc: "Vanguard membership requires the Sovereign Vault tier. This ensures dedicated infrastructure and the highest level of isolation." },
              { num: "00", label: "NO ADDITIONAL COST", desc: "Vanguard membership is included with Sovereign Vault. There are no additional fees, no premium pricing, no upsells." },
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <p className="text-prague-gold font-montserrat text-4xl font-normal mb-4">{item.num}</p>
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">
                  {item.label}
                </p>
                <p className="text-sm text-prague-bone/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: MEMBER BENEFITS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
            MEMBER BENEFITS
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-12 leading-tight">
            What Vanguard Members Receive.
          </h2>

          <div className="space-y-6">
            {[
              { num: "01", title: "ROADMAP CO-DEVELOPMENT", desc: "Direct input into the Interceptor roadmap. Your regulatory exposure becomes our development priority. Quarterly roadmap review sessions with the RTFCT engineering team." },
              { num: "02", title: "CUSTOM EVALUATION LOGIC", desc: "Co-develop proprietary evaluation criteria tailored to your industry, jurisdiction, and risk tolerance." },
              { num: "03", title: "INTELLIGENCE BRIEFINGS", desc: "Quarterly anonymized cross-industry threat briefings. Learn how other Vanguard members are addressing similar regulatory challenges." },
              { num: "04", title: "PRIORITY ACCESS", desc: "First access to new Interceptor verticals, features, and enforcement capabilities. Priority support with 2-hour SLA for critical issues." },
              { num: "05", title: "DESIGN PARTNERSHIP OPPORTUNITIES", desc: "Eligibility for paid design partnerships to co-develop custom Interceptor capabilities that benefit your specific use case." },
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <div className="flex items-start gap-6">
                  <span className="text-prague-gold font-montserrat text-2xl font-normal flex-shrink-0">{item.num}</span>
                  <div>
                    <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">{item.title}</p>
                    <p className="text-prague-bone/60">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CURRENT STATUS */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
                CURRENT STATUS
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 leading-tight">
                Five Seats Remaining.
              </h2>
              <p className="text-prague-bone/60 mb-8">
                As of June 2026, two of the seven Vanguard seats have been filled. Five seats remain available for qualifying organizations.
              </p>
              <p className="text-prague-gold font-montserrat text-xl font-normal tracking-wider uppercase">
                WAVE 1 CLOSES AUGUST 2, 2026
              </p>
            </div>
            <div>
              <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
                QUALIFICATION CRITERIA
              </p>
              <div className="space-y-6">
                {[
                  { label: "ORGANIZATION TYPE", desc: "Enterprise organizations with 500+ employees, or organizations in regulated industries (healthcare, legal, finance, government) regardless of size." },
                  { label: "AI MATURITY", desc: "Must have AI systems in production or planning to deploy within 6 months." },
                  { label: "REGULATORY EXPOSURE", desc: "Must face significant regulatory compliance obligations (EU AI Act, US ADMT, HIPAA, SEC/FINRA, FedRAMP, etc.)." },
                  { label: "COMMITMENT", desc: "Must commit to Sovereign Vault tier for minimum 12 months. Must participate in quarterly roadmap reviews." },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">
                      {item.label}
                    </p>
                    <p className="text-prague-bone/60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: APPLICATION FORM */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            APPLICATION
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 text-center leading-tight">
            Apply for the Vanguard Cohort
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            Submit your organization details below. We review applications within five business days.
          </p>

          {status === "success" ? (
            <div className="border border-prague-gold p-12 text-center">
              <p className="font-montserrat text-2xl font-normal mb-4 text-prague-gold">
                Application received.
              </p>
              <p className="text-prague-bone/60">
                Sovereign review in progress. We will respond within five business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    name="orgName"
                    required
                    value={formData.orgName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    required
                    value={formData.contactName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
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
                    Role / Title
                  </label>
                  <input
                    type="text"
                    name="role"
                    required
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                  Use Case
                </label>
                <textarea
                  name="useCase"
                  required
                  rows={4}
                  value={formData.useCase}
                  onChange={handleChange}
                  placeholder="Describe your AI systems, compliance challenges, and what you hope to achieve with the Vanguard program."
                  className="w-full px-4 py-3 bg-transparent border border-prague-slate/40 text-prague-bone font-montserrat text-sm placeholder:text-prague-bone/30 focus:border-prague-gold focus:outline-none transition-colors resize-none"
                />
              </div>
              <div>
                <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-2">
                  Estimated Records / Month
                </label>
                <select
                  name="estimatedRecordsPerMonth"
                  required
                  value={formData.estimatedRecordsPerMonth}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-prague-obsidian border border-prague-slate/40 text-prague-bone font-montserrat text-sm focus:border-prague-gold focus:outline-none transition-colors"
                >
                  <option value="">Select range</option>
                  <option value="0-10k">0 - 10,000</option>
                  <option value="10k-50k">10,000 - 50,000</option>
                  <option value="50k-150k">50,000 - 150,000</option>
                  <option value="150k-300k">150,000 - 300,000</option>
                  <option value="300k-1M">300,000 - 1,000,000</option>
                  <option value="1M+">1,000,000+</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={status === "submitting" || !webhookUrl}
                title={!webhookUrl ? "Factory relay not configured" : undefined}
                className="w-full px-8 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? "TRANSMITTING..." : "SUBMIT APPLICATION →"}
              </button>

              {status === "error" && (
                <p className="font-montserrat text-sm text-red-400 text-center">Relay offline. Try again.</p>
              )}
              {status === "disabled" && (
                <p className="font-montserrat text-sm text-prague-bone/40 text-center">Factory relay not configured.</p>
              )}
            </form>
          )}
        </div>
      </section>

      {/* SECTION 7: CTA */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
            JOIN THE CONSORTIUM
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            Shape the Future of AI Compliance.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Five seats remain. Wave 1 closes August 2, 2026. The organizations that join the Vanguard will not just survive the compliance storm - they will define how it is weathered.
          </p>
          <a
            href="/pricing"
            className="inline-block px-10 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-medium"
          >
            VIEW PRICING →
          </a>
          <p className="font-montserrat text-sm text-prague-bone/40 mt-6">
            Access is negotiated during Sovereign Vault onboarding. Five seats remaining.
          </p>
        </div>
      </section>
    </main>
  )
}
