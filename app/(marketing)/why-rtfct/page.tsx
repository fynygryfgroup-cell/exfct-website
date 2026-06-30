"use client"

export default function WhyRtfctPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-body">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-6">
            WHY RTFCT
          </p>
          <h1 className="font-display text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            Because the Alternative Is Existential.
          </h1>
          <p className="font-body text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            Organizations that treat AI compliance as a policy problem will not survive the enforcement era.
          </p>
        </div>
      </section>

      {/* SECTION 2: THE STAKES */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
                THE STAKES
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
                This Is Not a Technology Decision. This Is a Survival Decision.
              </h2>
              <p className="text-prague-bone/60 mb-8">
                The organizations that survive the AI compliance storm will be those that understood the existential nature of the threat and acted accordingly. The rest will face regulatory enforcement, litigation, and potential business failure.
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                  REGULATORY EXPOSURE
                </p>
                <p className="text-prague-bone/60">
                  Fines for AI compliance violations can reach millions of dollars per incident. The EU AI Act allows fines of up to 35M EUR or 7% of global revenue, whichever is higher.
                </p>
              </div>
              <div>
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                  LITIGATION RISK
                </p>
                <p className="text-prague-bone/60">
                  Without a complete evidentiary chain, organizations cannot prove good-faith compliance efforts. This makes them vulnerable to lawsuits, class actions, and criminal liability.
                </p>
              </div>
              <div>
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                  BUSINESS FAILURE
                </p>
                <p className="text-prague-bone/60">
                  In regulated industries (healthcare, legal, finance, government), loss of compliance certification can mean loss of license to operate. This is business-ending.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY NOT ALTERNATIVES */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            WHY NOT ALTERNATIVES
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            Other Approaches Will Not Work.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            There are many AI governance tools on the market. None of them provide structural compliance. Here is why they will fail when regulators come calling.
          </p>
          
          <div className="space-y-8">
            {[
              {
                approach: 'GOVERNANCE PLATFORMS',
                desc: 'Tools that help you write policy documents, conduct risk assessments, and perform periodic audits. These are organizational measures, not technical measures.',
                whyFail: 'Regulators explicitly require technical measures (EU AI Act Article 12, 19, 72). Policy documents alone are insufficient.',
                rtfct: 'RTFCT provides infrastructure-level enforcement that structurally meets regulatory requirements.'
              },
              {
                approach: 'MONITORING TOOLS',
                desc: 'Tools that monitor AI system behavior and generate alerts when suspicious activity is detected. These are passive observation tools.',
                whyFail: 'Monitoring is not enforcement. Regulators require active blocking of non-compliant interactions, not just detection after the fact.',
                rtfct: 'RTFCT Interceptor actively blocks non-compliant interactions at inference time, before the AI system responds.'
              },
              {
                approach: 'LOGGING SOLUTIONS',
                desc: 'Tools that log AI system interactions for later review. These provide audit trails but no enforcement.',
                whyFail: 'Logs can be tampered with, deleted, or lost. Regulators require cryptographically sealed, immutable records with chain of custody.',
                rtfct: 'RTFCT VLT creates cryptographically sealed, court-ready records with 1,095-day immutable storage.'
              },
              {
                approach: 'MODEL EVALUATION',
                desc: 'Tools that evaluate AI models for bias, toxicity, and other risks before deployment. These are pre-deployment checks.',
                whyFail: 'Pre-deployment evaluation cannot catch runtime violations (prompt injection, data exfiltration, policy changes). Regulators require runtime enforcement.',
                rtfct: 'RTFCT enforces policy at inference time, catching runtime violations that pre-deployment evaluation misses.'
              },
              {
                approach: 'DASHBOARD EXPORTS',
                desc: 'Tools that provide dashboards and exportable reports showing AI system activity. These are for internal use.',
                whyFail: 'Dashboard exports may not be court-admissible. They do not provide the cryptographic proof of integrity that regulators require.',
                rtfct: 'RTFCT generates court-ready evidentiary packages with cryptographic signatures and complete chain of custody.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <p className="text-prague-gold text-xl font-bold mb-4">{item.approach}</p>
                <p className="text-prague-bone/60 mb-4">{item.desc}</p>
                <div className="border-t border-prague-slate/30 pt-4">
                  <p className="text-red-400 text-sm font-medium tracking-wider uppercase mb-2">
                    WHY THEY WILL FAIL
                  </p>
                  <p className="text-sm text-red-400/70 mb-4">{item.whyFail}</p>
                  <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                    HOW RTFCT IS DIFFERENT
                  </p>
                  <p className="text-sm text-prague-gold">{item.rtfct}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE RTFCT DIFFERENCE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            THE RTFCT DIFFERENCE
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            We Are the Only Structural Compliance Solution.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            RTFCT is not an AI governance tool. It is not an AI monitoring tool. It is not an AI logging tool. RTFCT is an AI enforcement infrastructure.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: '01',
                title: 'INFRASTRUCTURE, NOT SOFTWARE',
                desc: 'RTFCT sits between your applications and AI systems. It is not a SaaS add-on. It is infrastructure-level enforcement.'
              },
              {
                num: '02',
                title: 'ENFORCEMENT, NOT MONITORING',
                desc: 'RTFCT actively blocks non-compliant interactions. It does not just observe and report. It enforces.'
              },
              {
                num: '03',
                title: 'INFERENCE-TIME, NOT POST-HOC',
                desc: 'RTFCT checks policy compliance at the moment of inference. Not after the fact. Not in batch. In real-time.'
              },
              {
                num: '04',
                title: 'CRYPTOGRAPHIC, NOT TRUST-BASED',
                desc: 'RTFCT uses cryptographic signing to prove data integrity. It does not rely on trust or organizational controls.'
              },
              {
                num: '05',
                title: 'STRUCTURAL, NOT ASPIRATIONAL',
                desc: 'RTFCT meets regulatory requirements through architecture, not policy documents. Compliance is built-in, not bolted-on.'
              },
              {
                num: '06',
                title: 'COURT-READY, NOT DASHBOARD-READY',
                desc: 'RTFCT generates court-ready evidentiary packages. Not dashboard exports. Not reports. Legal proof.'
              },
              {
                num: '07',
                title: 'IMMUTABLE, NOT DELETABLE',
                desc: 'RTFCT stores all artifacts in immutable R2 storage with 1,095-day retention. They cannot be altered or deleted.'
              },
              {
                num: '08',
                title: 'ZERO-TRUST, NOT HIGH-TRUST',
                desc: 'RTFCT assumes zero trust. Every artifact is independently verifiable. No single point of failure.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6 text-center">
                <p className="text-prague-gold text-2xl font-bold mb-4">{item.num}</p>
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-3">{item.title}</p>
                <p className="text-sm text-prague-bone/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CUSTOMER PROFILE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
                IDEAL CUSTOMER PROFILE
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
                Who Should Choose RTFCT.
              </h2>
              <p className="text-prague-bone/60 mb-8">
                RTFCT is not for everyone. We are for organizations that understand the existential stakes of AI compliance and are willing to invest in structural solutions.
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                  YOU ARE A FIT IF...
                </p>
                <ul className="space-y-3 text-prague-bone/60">
                  <li>You are in a regulated industry (healthcare, legal, finance, government)</li>
                  <li>You have AI systems in production or planning to deploy within 6 months</li>
                  <li>You face significant regulatory compliance obligations</li>
                  <li>You understand that policy documents alone are insufficient</li>
                  <li>You are willing to invest in infrastructure-level solutions</li>
                  <li>You want to be enforcement-ready before Wave 1 (August 2, 2026)</li>
                </ul>
              </div>
              <div>
                <p className="text-red-400 text-sm font-medium tracking-wider uppercase mb-2">
                  YOU ARE NOT A FIT IF...
                </p>
                <ul className="space-y-3 text-red-400/70">
                  <li>You are looking for a quick fix or a cheap solution</li>
                  <li>You believe policy documents are sufficient for compliance</li>
                  <li>You are not willing to make structural changes to your AI architecture</li>
                  <li>You are looking for a monitoring tool rather than an enforcement tool</li>
                  <li>You are not facing real regulatory exposure</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
            THE CHOICE
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            The Alternative Is Existential. The Solution Is RTFCT.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Organizations that choose RTFCT will be enforcement-ready before Wave 1 arrives. Organizations that do not will face regulatory exposure that could be business-ending. The choice is yours.
          </p>
          <a 
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block px-10 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-body text-sm tracking-wider uppercase font-medium"
          >
            BEGIN ONBOARDING →
          </a>
        </div>
      </section>
    </main>
  )
}