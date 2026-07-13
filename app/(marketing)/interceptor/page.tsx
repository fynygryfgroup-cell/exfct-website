"use client"

export default function InterceptorPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      {/* SECTION 1: HERO */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-6">
            THE EVOLUTION
          </p>
          <h1 className="font-montserrat text-5xl lg:text-7xl font-light mb-6 leading-tight">
            We are evolving as the laws evolve.
          </h1>
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            From Passive Records to Active Enforcement. The shift from Documentation to Prevention is the threshold every enterprise must cross. The question is not whether you will cross it. The question is whether your evidence substrate makes the crossing defensible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/pricing#interceptor"
              className="inline-block border border-prague-gold bg-transparent px-10 py-4 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5"
            >
              REVIEW INTERCEPTOR PRICING →
            </a>
            <a
              href="#gateway-architecture"
              className="inline-block px-10 py-4 border border-prague-slate/40 text-prague-bone hover:border-prague-gold hover:text-prague-gold transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-light"
            >
              SEE THE ARCHITECTURE →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 1.5: EVOLUTION NARRATIVE */}
      <section className="py-20 px-8 lg:px-20 border-t border-prague-slate/20">
        <div className="max-w-4xl mx-auto">
          <p className="text-prague-bone/80 text-lg lg:text-xl leading-relaxed mb-8">
            The competitors are selling Governance as a static state. We are selling Wave Survival.
          </p>
          <div className="space-y-6 text-prague-bone/60 leading-relaxed">
            <p>
              <span className="text-prague-gold font-montserrat text-sm tracking-wider uppercase">August 2, 2026:</span>{" "}
              Article 50 Transparency. The foundation is the record.
            </p>
            <p>
              <span className="text-prague-gold font-montserrat text-sm tracking-wider uppercase">January 1, 2027:</span>{" "}
              US State AI Laws. The gate is active enforcement.
            </p>
            <p>
              <span className="text-prague-gold font-montserrat text-sm tracking-wider uppercase">December 2, 2027:</span>{" "}
              Annex III High-Risk. The reckoning is structural.
            </p>
          </div>
          <div className="border-l-2 border-prague-gold pl-6 mt-10">
            <p className="text-prague-bone/80 italic text-lg">
              You cannot buy prevention in 2027 with a log file from 2026. The Interceptor is the evolution of the VLT from witness to sentry.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT IS INTERCEPTOR */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
                WHAT IS INTERCEPTOR
              </p>
              <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
                The enforcement gateway
              </h2>
              <p className="text-prague-bone/60 mb-8">
                Interceptor sits between your applications and AI systems as a transparent enforcement layer. Every inference request passes through Interceptor, where it is evaluated against your coverage policy matrix in real-time.
              </p>
              <p className="text-prague-bone/60 mb-8">
                Every inference request is logged to the VLT with a cryptographic signature and forwarded, whether it is allowed or held for review. Every interaction generates a court-ready evidentiary artifact, regardless of the enforcement outcome.
              </p>
              <div className="border-l-2 border-prague-gold pl-6">
                <p className="text-prague-bone/80 italic">
                  &ldquo;The shift from Documentation to Prevention is not a single threshold. It is a structural evolution. Every wave you survive makes the next one survivable.&rdquo;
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
                  label: "CRYPTOGRAPHIC SIGNING",
                  desc: "SHA3-256 signature on every interaction. Every request, response, and policy evaluation cryptographically sealed.",
                },
                {
                  label: "POLICY MATRIX",
                  desc: "Jurisdiction-specific coverage rules. Industry-specific enforcement. Custom evaluation logic for your organization.",
                },
              ].map((item, i) => (
                <div key={i} className="border border-prague-slate/40 p-4">
                  <p className="text-prague-gold font-montserrat text-xs tracking-wider uppercase mb-2">
                    {item.label}
                  </p>
                  <p className="text-sm text-prague-bone/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GATEWAY ARCHITECTURE */}
      <section id="gateway-architecture" className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            ARCHITECTURE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            How Interceptor works
          </h2>

          <div className="border border-prague-slate/30 p-12 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-6">
              {/* Architecture flow */}
              <div className="w-full grid grid-cols-5 gap-4 items-center text-center">
                <div className="border border-prague-slate/40 p-4">
                  <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">YOUR APP</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">Inference Request</p>
                </div>
                <div className="flex justify-center">
                  <span className="text-prague-gold font-montserrat text-lg">&rarr;</span>
                </div>
                <div className="border-2 border-prague-gold p-4">
                  <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">INTERCEPTOR</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">Policy Evaluation</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">SHA3-256 Signing</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">Allow / Hold</p>
                </div>
                <div className="flex justify-center">
                  <span className="text-prague-gold font-montserrat text-lg">&rarr;</span>
                </div>
                <div className="border border-prague-slate/40 p-4">
                  <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">AI MODEL</p>
                  <p className="font-montserrat text-[9px] text-prague-bone/40">Covered Request</p>
                </div>
              </div>

              <div className="flex justify-center">
                <span className="text-prague-bronze font-montserrat text-lg">&darr;</span>
              </div>

              <div className="border border-prague-slate/40 p-4 w-64 text-center">
                <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">VLT VAULT</p>
                <p className="font-montserrat text-[9px] text-prague-bone/40">1,095-Day Immutable Storage</p>
                <p className="font-montserrat text-[9px] text-prague-bone/40">Court-Ready Artifacts</p>
              </div>
            </div>
          </div>

          <p className="text-center font-montserrat text-xs text-prague-bone/40 mt-8">
            Simplified architecture diagram. Full technical specification available in Documentation.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-16">
            {[
              {
                num: "01",
                title: "INTERCEPT",
                desc: "Every inference request is intercepted in the request path before it reaches the AI system. No request bypasses the gateway.",
              },
              {
                num: "02",
                title: "EVALUATE",
                desc: "The request is evaluated against your active coverage policy matrix at inference time. Jurisdiction-specific rules resolve in sub-millisecond latency.",
              },
              {
                num: "03",
                title: "LOG & FORWARD",
                desc: "Every request is logged to the VLT with a SHA3-256 signature and forwarded — allowed or held for review. The evidentiary artifact is created regardless of the outcome.",
              },
            ].map((item) => (
              <div key={item.num} className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-3xl font-light mb-3">{item.num}</p>
                <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-2">{item.title}</p>
                <p className="text-sm text-prague-bone/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3.5: COMPETITIVE INTERCEPT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            WHY INTERCEPTOR
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Not parity. Intercept.
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                label: "TOXIC ASSET DETECTION",
                narrative: "If it is not in the VLT, it is a Toxic Asset.",
                desc: "Unlogged inference is not just an inventory gap. It is liability. Every shadow AI call is an evidentiary hole a regulator will find.",
              },
              {
                label: "THE JURISDICTIONAL ENGINE",
                narrative: "We do not map risks. We map enforcement dates.",
                desc: "Our coverage graph is a timeline, not a diagram. Every policy is pinned to a statutory deadline, not a best-practice framework.",
              },
              {
                label: "THE 13 DEADLINES AS CODE",
                narrative: "Every wave gets a versioned policy package.",
                desc: "Not a PDF. A versioned rtfct-policy-wave-N package deployed to your enforcement layer. Coverage as infrastructure, not documentation.",
              },
              {
                label: "FORENSIC RELAY",
                narrative: "One-click export to your SIEM.",
                desc: "Splunk, Sentinel, Datadog. If the VLT does not show up in the CISO\u2019s existing security stack, we do not exist to them.",
              },
              {
                label: "PROOF OF CHAIN",
                narrative: "Proof of Decision vs. Proof of Architecture.",
                desc: "Others sign decisions. RTFCT signs the entire evidentiary chain. Every request, every evaluation, every policy version, cryptographically sealed.",
              },
              {
                label: "PARTNER POSITION",
                narrative: "Explainability is not our lane.",
                desc: "Fiddler tells you why the model drifted. RTFCT proves you knew it drifted and did nothing. We are the accountability layer, not the observability layer.",
              },
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/30 p-6">
                <p className="text-prague-gold font-montserrat text-xs tracking-wider uppercase mb-2">
                  {item.label}
                </p>
                <p className="text-prague-bone/90 font-montserrat text-lg font-light mb-3">
                  {item.narrative}
                </p>
                <p className="text-sm text-prague-bone/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERCEPTOR PRICING */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            PRE-ORDER · DEPLOYS Q4 2026
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 text-center leading-tight">
            Interceptor pricing
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            The Interceptor is a usage-based enforcement overlay, not a standalone tier. Base pricing includes the enforcement gateway. Usage scales with connected AI systems.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div
              data-plan-code="interceptor_monthly"
              className="border border-prague-slate/30 p-8"
            >
              <h3 className="font-montserrat text-2xl font-light mb-4">Monthly</h3>
              <p className="text-3xl font-light mb-1">
                $5,000
                <span className="text-base font-light text-prague-bone/50 ml-1">base / mo</span>
              </p>
              <p className="font-montserrat text-sm text-prague-bone/40 mb-6">
                + $800/mo per AI system
              </p>
              <div className="border-t border-prague-slate/20 pt-6 space-y-3">
                <p className="text-sm text-prague-bone/60">Inference-time policy evaluation gateway</p>
                <p className="text-sm text-prague-bone/60">Every request logged to the VLT, allowed or held</p>
                <p className="text-sm text-prague-bone/60">SHA3-256 cryptographic signing</p>
                <p className="text-sm text-prague-bone/60">Billed monthly. No long-term commitment.</p>
              </div>
              <p className="font-montserrat text-[10px] text-prague-bone/30 mt-6 tracking-wider uppercase">
                Lago Plan Code: interceptor_monthly
              </p>
            </div>

            <div
              data-plan-code="interceptor_yearly"
              className="border border-prague-gold/50 p-8"
            >
              <h3 className="font-montserrat text-2xl font-light mb-4">Yearly</h3>
              <p className="text-3xl font-light mb-1">
                $60,000
                <span className="text-base font-light text-prague-bone/50 ml-1">base / yr</span>
              </p>
              <p className="font-montserrat text-sm text-prague-bone/40 mb-6">
                + $9,600/yr per AI system
              </p>
              <div className="border-t border-prague-slate/20 pt-6 space-y-3">
                <p className="text-sm text-prague-bone/60">Inference-time policy evaluation gateway</p>
                <p className="text-sm text-prague-bone/60">Every request logged to the VLT, allowed or held</p>
                <p className="text-sm text-prague-bone/60">SHA3-256 cryptographic signing</p>
                <p className="text-sm text-prague-bone/60">36-month commitment. Priority support SLA.</p>
              </div>
              <p className="font-montserrat text-[10px] text-prague-bone/30 mt-6 tracking-wider uppercase">
                Lago Plan Code: interceptor_yearly
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-12">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-prague-slate/30">
                  <th className="font-montserrat text-xs text-prague-gold tracking-wider uppercase text-left py-3 px-4">Configuration</th>
                  <th className="font-montserrat text-xs text-prague-gold tracking-wider uppercase text-left py-3 px-4">Monthly Cost</th>
                  <th className="font-montserrat text-xs text-prague-gold tracking-wider uppercase text-left py-3 px-4">Yearly Cost</th>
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
                    <td className="font-montserrat text-sm text-prague-bone/50 py-3 px-4">{row.monthly}</td>
                    <td className="font-montserrat text-sm text-prague-bone/50 py-3 px-4">{row.yearly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="font-montserrat text-[11px] text-prague-bone/40 mt-6">
              Configurations above show the $5,000 monthly base plus $800 per connected AI system.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-bronze font-montserrat text-sm tracking-wider uppercase mb-4">
            ACTIVATE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Deploy inference-time enforcement
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Interceptor is available for pre-order as a future add-on to any passive tier. Reserve enforcement before Wave 1 arrives.
          </p>
          <a
            href="/pricing#interceptor"
            className="inline-block border border-prague-gold bg-transparent px-10 py-4 text-prague-gold hover:bg-prague-gold/5 transition-colors duration-300 font-montserrat text-sm tracking-[0.15em] uppercase font-light"
          >
            PRE-ORDER INTERCEPTOR →
          </a>
        </div>
      </section>
    </main>
  )
}
