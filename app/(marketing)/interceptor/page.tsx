"use client"

export default function InterceptorPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-body">
      {/* SECTION 1: HERO */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-6">
            INFERENCE-TIME ENFORCEMENT
          </p>
          <h1 className="font-display text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            INTERCEPTOR
          </h1>
          <p className="font-body text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            Real-time policy enforcement at the inference layer. Every AI request evaluated, every non-compliant interaction blocked before it reaches the model. Not after. Before.
          </p>
        </div>
      </section>

      {/* SECTION 2: WHAT IS INTERCEPTOR */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
                WHAT IS INTERCEPTOR
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
                The Enforcement Gateway
              </h2>
              <p className="text-prague-bone/60 mb-8">
                Interceptor sits between your applications and AI systems as a transparent enforcement layer. Every inference request passes through Interceptor, where it is evaluated against your compliance policy matrix in real-time.
              </p>
              <p className="text-prague-bone/60 mb-8">
                Non-compliant requests are blocked before the AI system responds. Compliant requests are logged with cryptographic signatures and forwarded. Every interaction generates a court-ready evidentiary artifact.
              </p>
              <div className="border-l-2 border-prague-gold pl-6">
                <p className="text-prague-bone/80 italic">
                  &ldquo;Compliance is not a feature you enable. It is architecture you deploy.&rdquo;
                </p>
              </div>
            </div>
            <div className="space-y-6">
              {[
                {
                  label: "REAL-TIME EVALUATION",
                  desc: "Every inference request evaluated against your policy matrix before reaching the AI system. Sub-millisecond latency overhead.",
                },
                {
                  label: "ACTIVE BLOCKING",
                  desc: "Non-compliant interactions are blocked in real-time. Not detected after the fact. Not flagged for review. Blocked.",
                },
                {
                  label: "CRYPTOGRAPHIC SIGNING",
                  desc: "SHA3-256 signature on every interaction. Every request, response, and policy evaluation cryptographically sealed.",
                },
                {
                  label: "POLICY MATRIX",
                  desc: "Jurisdiction-specific compliance rules. Industry-specific enforcement. Custom evaluation logic for your organization.",
                },
              ].map((item, i) => (
                <div key={i} className="border border-prague-slate/40 p-4">
                  <p className="text-prague-gold font-meta text-xs tracking-wider uppercase mb-2">
                    {item.label}
                  </p>
                  <p className="text-sm text-prague-bone/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ARCHITECTURE DIAGRAM PLACEHOLDER */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            ARCHITECTURE
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            How Interceptor Works
          </h2>

          <div className="border border-prague-slate/30 p-12 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-6">
              {/* Architecture flow */}
              <div className="w-full grid grid-cols-5 gap-4 items-center text-center">
                <div className="border border-prague-slate/40 p-4">
                  <p className="font-meta text-[10px] text-prague-gold tracking-wider uppercase mb-1">YOUR APP</p>
                  <p className="font-meta text-[9px] text-prague-bone/40">Inference Request</p>
                </div>
                <div className="flex justify-center">
                  <span className="text-prague-gold font-meta text-lg">&rarr;</span>
                </div>
                <div className="border-2 border-prague-gold p-4">
                  <p className="font-meta text-[10px] text-prague-gold tracking-wider uppercase mb-1">INTERCEPTOR</p>
                  <p className="font-meta text-[9px] text-prague-bone/40">Policy Evaluation</p>
                  <p className="font-meta text-[9px] text-prague-bone/40">SHA3-256 Signing</p>
                  <p className="font-meta text-[9px] text-prague-bone/40">Block / Forward</p>
                </div>
                <div className="flex justify-center">
                  <span className="text-prague-gold font-meta text-lg">&rarr;</span>
                </div>
                <div className="border border-prague-slate/40 p-4">
                  <p className="font-meta text-[10px] text-prague-gold tracking-wider uppercase mb-1">AI MODEL</p>
                  <p className="font-meta text-[9px] text-prague-bone/40">Compliant Request</p>
                </div>
              </div>

              <div className="flex justify-center">
                <span className="text-prague-slate font-meta text-lg">&darr;</span>
              </div>

              <div className="border border-prague-slate/40 p-4 w-64 text-center">
                <p className="font-meta text-[10px] text-prague-gold tracking-wider uppercase mb-1">VLT VAULT</p>
                <p className="font-meta text-[9px] text-prague-bone/40">1,095-Day Immutable Storage</p>
                <p className="font-meta text-[9px] text-prague-bone/40">Court-Ready Artifacts</p>
              </div>
            </div>
          </div>

          <p className="text-center font-meta text-xs text-prague-bone/40 mt-8">
            Simplified architecture diagram. Full technical specification available in Documentation.
          </p>
        </div>
      </section>

      {/* SECTION 4: INTERCEPTOR PRICING */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            ADD-ON PRICING
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 text-center leading-tight">
            Interceptor Pricing
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            Interceptor is available as an add-on to any RECORD plan. Base pricing includes the enforcement gateway. Per-system pricing scales with your AI infrastructure.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div
              data-plan-code="interceptor_monthly"
              className="border border-prague-slate/30 p-8"
            >
              <h3 className="font-display text-2xl font-normal mb-4">Monthly</h3>
              <p className="text-3xl font-normal mb-1">
                $5,000
                <span className="text-base font-light text-prague-bone/50 ml-1">base / mo</span>
              </p>
              <p className="font-meta text-sm text-prague-bone/40 mb-6">
                + $800 per connected AI system
              </p>
              <div className="border-t border-prague-slate/20 pt-6 space-y-3">
                <p className="text-sm text-prague-bone/60">Inference-time policy enforcement</p>
                <p className="text-sm text-prague-bone/60">Real-time blocking of non-compliant requests</p>
                <p className="text-sm text-prague-bone/60">SHA3-256 cryptographic signing</p>
                <p className="text-sm text-prague-bone/60">Billed monthly. No long-term commitment.</p>
              </div>
              <p className="font-meta text-[10px] text-prague-bone/30 mt-6 tracking-wider uppercase">
                Lago Plan Code: interceptor_monthly
              </p>
            </div>

            <div
              data-plan-code="interceptor_yearly"
              className="border border-prague-gold/50 p-8"
            >
              <h3 className="font-display text-2xl font-normal mb-4">Yearly</h3>
              <p className="text-3xl font-normal mb-1">
                $60,000
                <span className="text-base font-light text-prague-bone/50 ml-1">base / yr</span>
              </p>
              <p className="font-meta text-sm text-prague-bone/40 mb-6">
                + $9,600 per connected AI system / yr
              </p>
              <div className="border-t border-prague-slate/20 pt-6 space-y-3">
                <p className="text-sm text-prague-bone/60">Inference-time policy enforcement</p>
                <p className="text-sm text-prague-bone/60">Real-time blocking of non-compliant requests</p>
                <p className="text-sm text-prague-bone/60">SHA3-256 cryptographic signing</p>
                <p className="text-sm text-prague-bone/60">12-month commitment. Priority support SLA.</p>
              </div>
              <p className="font-meta text-[10px] text-prague-bone/30 mt-6 tracking-wider uppercase">
                Lago Plan Code: interceptor_yearly
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-12">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-prague-slate/30">
                  <th className="font-meta text-xs text-prague-gold tracking-wider uppercase text-left py-3 px-4">Configuration</th>
                  <th className="font-meta text-xs text-prague-gold tracking-wider uppercase text-left py-3 px-4">Monthly Cost</th>
                  <th className="font-meta text-xs text-prague-gold tracking-wider uppercase text-left py-3 px-4">Yearly Cost</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { config: "Base (gateway only)", monthly: "$5,000/mo", yearly: "$60,000/yr" },
                  { config: "Base + 1 AI system", monthly: "$5,800/mo", yearly: "$69,600/yr" },
                  { config: "Base + 5 AI systems", monthly: "$9,000/mo", yearly: "$108,000/yr" },
                  { config: "Base + 10 AI systems", monthly: "$13,000/mo", yearly: "$156,000/yr" },
                  { config: "Base + 25 AI systems", monthly: "$25,000/mo", yearly: "$300,000/yr" },
                  { config: "Base + 50 AI systems", monthly: "$45,000/mo", yearly: "$540,000/yr" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-prague-slate/15">
                    <td className="text-sm text-prague-bone/60 py-3 px-4">{row.config}</td>
                    <td className="font-meta text-sm text-prague-bone/50 py-3 px-4">{row.monthly}</td>
                    <td className="font-meta text-sm text-prague-bone/50 py-3 px-4">{row.yearly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
            ACTIVATE
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            Deploy Inference-Time Enforcement
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Interceptor is available as an add-on to any RECORD plan. Activate enforcement before Wave 1 arrives.
          </p>
          <a
            href="/pricing?tab=interceptor"
            className="inline-block px-10 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-body text-sm tracking-wider uppercase font-medium"
          >
            ACTIVATE INTERCEPTOR →
          </a>
        </div>
      </section>
    </main>
  )
}
