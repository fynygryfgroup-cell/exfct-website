"use client"
import TerminalPanel from '@/components/TerminalPanel'

export default function ArchitecturePage() {
  return (
    <main className="bg-[#0f1f2a] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-6">
            THE ARCHITECTURE
          </p>
          <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
            Infrastructure-level sovereignty.
          </h1>
          <p className="text-xl lg:text-2xl text-[#f5f0e8]/60 mb-12 max-w-3xl mx-auto">
            Not Software-Level Coverage. The Interceptor sits between your applications and AI systems, enforcing policy at inference time.
          </p>
        </div>
      </section>

      {/* SECTION 2: CORE PRINCIPLES */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4">
                CORE PRINCIPLES
              </p>
              <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
                Four pillars of sovereign AI.
              </h2>
              <p className="text-[#f5f0e8]/60 mb-12">
                These are not features. They are architectural invariants that define what it means to have sovereign AI infrastructure.
              </p>
            </div>
            <div className="w-full">
              <TerminalPanel />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                title: 'CRYPTOGRAPHIC SIGNING AT THE EDGE',
                desc: 'Every inference request and response is signed with SHA3-256 at the network edge. Not server-side. Not post-hoc. At the moment of transit.',
                color: '#e6ce7e'
              },
              {
                title: 'ZERO-TRUST EVIDENTIARY CHAIN',
                desc: 'Each artifact is independently verifiable without trusting the system that generated it. The chain of custody is cryptographic, not organizational.',
                color: '#e6ce7e'
              },
              {
                title: 'R2-BACKED IMMUTABLE STORAGE',
                desc: 'Cloudflare R2 provides the storage layer with EU data residency options. Objects are write-once, append-never, delete-never.',
                color: '#e6ce7e'
              },
              {
                title: 'INFERENCE-TIME ENFORCEMENT',
                desc: 'Policy coverage is checked before the AI system responds. Violations are blocked. Evidence is generated. This happens in milliseconds, every time.',
                color: '#e6ce7e'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-3">{item.title}</p>
                <p className="text-sm text-[#f5f0e8]/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE VLT */}
      <section id="vlt" className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4">
            THE VERIFIED LEDGER TECHNOLOGY
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            1,095-day anchor. Every interaction. Immutably recorded.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-12 max-w-3xl">
            The VLT creates a cryptographically sealed, court-ready record of every AI decision and response your systems generate. Not a log file. Not a dashboard export. A structural evidentiary chain.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-t-2 border-[#e6ce7e] pt-6">
              <p className="text-[#e6ce7e] text-4xl font-light mb-2">1,095 DAYS</p>
              <p className="text-sm text-[#f5f0e8]/60">Retention anchor matching EU AI Act Annex I maximum, exceeding Annex III floor by 12 months</p>
            </div>
            <div className="border-t-2 border-[#e6ce7e] pt-6">
              <p className="text-[#e6ce7e] text-4xl font-light mb-2">SHA3-256</p>
              <p className="text-sm text-[#f5f0e8]/60">Cryptographic signing standard per artifact, FIPS 202 compliant</p>
            </div>
            <div className="border-t-2 border-[#e6ce7e] pt-6">
              <p className="text-[#e6ce7e] text-4xl font-light mb-2">REAL-TIME</p>
              <p className="text-sm text-[#f5f0e8]/60">No batch processing. No latency on the evidentiary chain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERCEPTOR ARCHITECTURE */}
      <section className="py-20 px-8 lg:px-20 bg-[#0f1f2a]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4">
            INTERCEPTOR ARCHITECTURE
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            The enforcement gateway.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-12 max-w-2xl">
            The Interceptor is not a monitoring tool. It is an enforcement gateway that sits in the request path between your applications and your AI systems.
          </p>
          
          <div className="space-y-8">
            {[
              {
                num: '01',
                title: 'REQUEST INTERCEPTION',
                desc: 'All inference requests pass through the Interceptor. The request is logged, timestamped, and cryptographically signed before reaching the AI system.'
              },
              {
                num: '02',
                title: 'POLICY EVALUATION',
                desc: 'The request is evaluated against your active policy matrix. This includes jurisdictional rules, model allow-lists, content filtering, and disclosure requirements.'
              },
              {
                num: '03',
                title: 'DECISION GATE',
                desc: 'If the request complies with all active policies, it proceeds to the AI system. If any policy is violated, the request is blocked and an evidentiary artifact is generated.'
              },
              {
                num: '04',
                title: 'RESPONSE INTERCEPTION',
                desc: 'The AI system response is intercepted. It is logged, timestamped, signed, and evaluated for coverage. Disclosure requirements are automatically appended.'
              },
              {
                num: '05',
                title: 'ARTIFACT VAULTING',
                desc: 'Complete interaction records - request, policy evaluation, decision, response - are cryptographically sealed and stored in immutable R2 storage with the 1,095-day anchor.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <div className="flex items-start gap-6">
                  <span className="text-[#e6ce7e] text-2xl font-light flex-shrink-0">{item.num}</span>
                  <div>
                    <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-2">{item.title}</p>
                    <p className="text-sm text-[#f5f0e8]/60">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DATA FLOW */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4">
            DATA FLOW
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            How information moves through the system.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-12 max-w-2xl">
            Every interaction follows the same path. There are no backdoors. There are no exceptions.
          </p>
          
          <div className="space-y-4 text-left">
            {[
              'APPLICATION → INTERCEPTOR → POLICY EVALUATION → [ALLOW/DENY] → AI SYSTEM → RESPONSE INTERCEPTION → DISCLOSURE APPEND → APPLICATION',
              '↓',
              'EVIDENTIARY ARTIFACT → CRYPTOGRAPHIC SIGNING → R2 VAULT → 1,095-DAY ANCHOR'
            ].map((text, i) => (
              <p key={i} className="font-montserrat text-[10px] tracking-wider uppercase text-[#c4a35a] leading-relaxed">
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: COVERAGE MAPPING */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4">
            COVERAGE MAPPING
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Structural coverage. Not aspirational.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-12 max-w-2xl">
            The architecture is designed to structurally meet regulatory obligations, not aspirationally address them through policy documents and manual processes.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                jurisdiction: 'EU AI ACT',
                articles: ['Article 12 - Logging obligations', 'Article 19 - Record-keeping', 'Article 72 - Post-market monitoring'],
                coverage: 'FULL - Automated at infrastructure level'
              },
              {
                jurisdiction: 'US State AI Laws',
                articles: ['Colorado SB 24-205', 'California AB 2013', 'Texas TRAIGA'],
                coverage: 'FULL - Active enforcement at inference time'
              },
              {
                jurisdiction: 'SECTOR-SPECIFIC',
                articles: ['HIPAA (Healthcare)', 'SEC/FINRA (Finance)', 'FedRAMP (Government)'],
                coverage: 'CUSTOM - Interceptor verticals provide tailored coverage'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-4">{item.jurisdiction}</p>
                <ul className="space-y-2 mb-4">
                  {item.articles.map((article, j) => (
                    <li key={j} className="text-sm text-[#f5f0e8]/60 list-disc list-inside ml-4">{article}</li>
                  ))}
                </ul>
                <p className="text-[#e6ce7e] text-xs font-light tracking-wider uppercase">{item.coverage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4">
            READY TO BUILD
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            The architecture is available now.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-12 max-w-2xl mx-auto">
            Sovereign onboarding includes dedicated infrastructure provisioning, VLT initialization, and policy mapping against your active regulatory obligations.
          </p>
          <a 
            href="/vanguard"
            className="inline-block border border-[#e6ce7e] bg-transparent px-10 py-4 text-sm font-light uppercase tracking-[0.15em] text-[#e6ce7e] transition-colors duration-300 hover:bg-[#e6ce7e]/5"
          >
            BEGIN ONBOARDING →
          </a>
        </div>
      </section>
    </main>
  )
}