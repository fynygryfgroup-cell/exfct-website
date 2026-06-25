"use client"
import { useState, useEffect } from 'react'
import LatticePanel from '@/components/LatticePanel'
import TerminalPanel from '@/components/TerminalPanel'

// Reuse homepage components
const ConstellationGraphic = LatticePanel
const TerminalBlock = TerminalPanel

export default function ProductPage() {
  return (
    <main className="bg-[#090909] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-6">
            THE INTERCEPTOR
          </p>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Real-Time AI Enforcement Infrastructure.
          </h1>
          <p className="text-xl lg:text-2xl text-[#aaaaaa] mb-12 max-w-3xl mx-auto">
            Active policy enforcement at inference time. Cryptographic evidence, automatically. Built for the organizations where failure has consequences.
          </p>
          <a 
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block px-8 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e] hover:text-[#090909] transition-colors duration-300 text-sm tracking-wider uppercase"
          >
            BEGIN SOVEREIGN VAULT ONBOARDING →
          </a>
        </div>
        <div className="w-full h-px bg-[#e6ce7e] mt-20" />
      </section>

      {/* SECTION 2: THE PARADIGM SHIFT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                THE PROBLEM
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Compliance Is No Longer a Policy Question. It Is an Infrastructure Question.
              </h2>
              <blockquote className="text-2xl lg:text-3xl text-[#e6ce7e] italic mb-8">
                "The window for aspirational governance has closed."
              </blockquote>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  WAVE 1 - AUG 2, 2026
                </p>
                <p className="text-[#aaaaaa]">
                  EU AI Act Article 50 transparency enforcement begins. Chatbot identification and AI-generated content disclosure are no longer voluntary.
                </p>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  WAVE 2 - JAN 1, 2027
                </p>
                <p className="text-[#aaaaaa]">
                  US ADMT compliance. Colorado SB 26-189 and California CCPA Automated Decision-Making rules become enforceable.
                </p>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  WAVE 3 - DEC 2, 2027
                </p>
                <p className="text-[#aaaaaa]">
                  EU High-Risk enforcement. AI Act Annex III full high-risk operator obligations. Organizations without evidentiary records face immediate regulatory exposure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE VLT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                THE VERIFIED LEDGER TECHNOLOGY
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Every Decision. Every Interaction. Immutably Recorded.
              </h2>
              <p className="text-[#aaaaaa] mb-8">
                The VLT creates a cryptographically sealed, court-ready record of every AI decision and response your systems generate. Not a log file. Not a dashboard export. A structural evidentiary chain that exists before any regulator asks for it.
              </p>
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <p className="text-3xl text-[#e6ce7e] font-bold mb-2">1,095 DAYS</p>
                  <p className="text-sm text-[#aaaaaa]">Retention anchor (exceeds EU AI Act Annex I maximum by 12 months)</p>
                </div>
                <div>
                  <p className="text-3xl text-[#e6ce7e] font-bold mb-2">SHA3-256</p>
                  <p className="text-sm text-[#aaaaaa]">Cryptographic signing standard per artifact</p>
                </div>
                <div>
                  <p className="text-3xl text-[#e6ce7e] font-bold mb-2">REAL-TIME</p>
                  <p className="text-sm text-[#aaaaaa]">No batch processing. No latency on the evidentiary chain.</p>
                </div>
              </div>
              <a 
                href="/architecture"
                className="inline-block mt-8 px-8 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e] hover:text-[#090909] transition-colors duration-300 text-sm tracking-wider uppercase"
              >
                SEE THE ARCHITECTURE →
              </a>
            </div>
            <div className="flex justify-center">
              <div className="w-96 h-96 opacity-20">
                <ConstellationGraphic />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERCEPTOR CORE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            INTERCEPTOR CORE
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            US ADMT Enforcement. Active. At Inference Time.
          </h2>
          <p className="text-[#aaaaaa] mb-12 max-w-2xl">
            Interceptor Core maps your AI systems against the current US state AI regulatory matrix. Policy compliance is checked at inference time - not in a quarterly audit. Violations are blocked. Evidence is generated. Automatically.
          </p>
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div />
            <div className="grid grid-cols-2 gap-4">
              {["ACTIVE BLOCKING - Policy violations intercepted before response delivery",
               "POLICY MAPPING - Auto-mapped against TRAIGA, CO SB 205, CA CCPA ADM",
               "ARTIFACT GENERATION - EVD artifact created per interaction, vault-anchored",
               "DISCLOSURE ENFORCEMENT - Art. 50-equivalent transparency at the system layer",
               "COURT-READY EXPORT - One-click evidentiary package generation",
               "MULTI-SYSTEM COVERAGE - $800/mo per AI system, no per-interaction fees"].map((text, i) => (
                <div key={i} className="border border-[#355663] p-4">
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    {text.split(' - ')[0]}
                  </p>
                  <p className="text-sm text-[#aaaaaa]">{text.split(' - ')[1]}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="border border-[#e6ce7e] p-6 mt-12 max-w-md">
            <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
              INTERCEPTOR CORE
            </p>
            <p className="text-2xl font-bold mb-2">$5,000 / month base</p>
            <p className="text-sm text-[#aaaaaa]">+ $800 / month per AI system</p>
            <p className="text-xs text-[#666666] mt-2">Sovereign Vault tier required.</p>
          </div>
          
          <a 
            href="/exposure"
            className="inline-block mt-8 px-8 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e] hover:text-[#090909] transition-colors duration-300 text-sm tracking-wider uppercase"
          >
            MAP YOUR EXPOSURE →
          </a>
        </div>
      </section>

      {/* SECTION 5: INTERCEPTOR EU */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            INTERCEPTOR EU
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            EU AI Act Enforcement. Articles 12, 19, and 72. Structurally Covered.
          </h2>
          <p className="text-[#aaaaaa] mb-12 max-w-2xl">
            Interceptor EU extends the enforcement layer to the full EU AI Act compliance surface. Article 12 logging. Article 19 record-keeping. Article 72 post-market monitoring. Each obligation is not aspirationally addressed - it is structurally met by the architecture before the regulator arrives.
          </p>
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="grid grid-cols-2 gap-4 lg:order-2">
              {["ART. 12 LOGGING - Automated logging for all high-risk AI system interactions",
               "ART. 19 RECORDS - Record-keeping obligations met at the infrastructure layer",
               "ART. 72 MONITORING - Post-market monitoring evidentiary chain, continuous",
               "ANNEX I COVERAGE - Safety-critical AI full enforcement (Aug 2, 2028 deadline)",
               "ANNEX III COVERAGE - High-risk operator obligations (Dec 2, 2027 deadline)",
               "EU DATA RESIDENCY - R2 storage with EU data residency options available"].map((text, i) => (
                <div key={i} className="border border-[#355663] p-4">
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    {text.split(' - ')[0]}
                  </p>
                  <p className="text-sm text-[#aaaaaa]">{text.split(' - ')[1]}</p>
                </div>
              ))}
            </div>
            <div className="lg:order-1" />
          </div>
          
          <div className="border border-[#e6ce7e] p-6 mt-12 max-w-md">
            <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
              INTERCEPTOR EU
            </p>
            <p className="text-2xl font-bold mb-2">€7,500 / month base</p>
            <p className="text-sm text-[#aaaaaa]">+ €1,200 / month per AI system</p>
            <p className="text-xs text-[#666666] mt-2">12-month minimum. EU data residency included.</p>
          </div>
          
          <a 
            href="/eu-coverage"
            className="inline-block mt-8 px-8 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e] hover:text-[#090909] transition-colors duration-300 text-sm tracking-wider uppercase"
          >
            REVIEW EU COVERAGE →
          </a>
        </div>
      </section>

      {/* SECTION 6: THE ARCHITECTURE */}
      <section className="py-20 px-8 lg:px-20 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                THE ARCHITECTURE
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Infrastructure-Level Sovereignty. Not Software-Level Compliance.
              </h2>
              <p className="text-[#aaaaaa] mb-8">
                The Interceptor does not sit on top of your AI stack. It sits between your applications and your AI systems. Every inference call passes through the enforcement gateway. Policy is checked. Evidence is generated. The response is released or blocked. This happens in milliseconds. It happens every time. It happens without human intervention.
              </p>
              <div className="space-y-4 text-left">
                {["CRYPTOGRAPHIC SIGNING AT THE EDGE - Not server-side, not post-hoc.",
                 "ZERO-TRUST EVIDENTIARY CHAIN - Each artifact independently verifiable.",
                 "R2-BACKED IMMUTABLE STORAGE - EU data residency options available.",
                 "INFERENCE-TIME ENFORCEMENT - Active blocking, not passive monitoring."].map((text, i) => (
                  <p key={i} className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase">
                    {text}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-96 h-64">
                <TerminalBlock />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: THE VANGUARD COHORT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center">
              <img 
                src="/assets/slides/slide-07-momentum.jpg" 
                alt="Vanguard" 
                className="w-full max-w-md h-auto object-cover rounded"
              />
            </div>
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                THE VANGUARD
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Seven Seats. Direct Influence. Closed Application.
              </h2>
              <p className="text-[#aaaaaa] mb-8">
                The Vanguard Cohort is not an early access program. It is a governing consortium. Seven General Counsels and CISOs who actively co-develop the Interceptor roadmap. Their intelligence on enterprise AI breach attempts and regulatory exposure becomes the signal that keeps the infrastructure ahead of the regulatory curve.
              </p>
              <p className="text-[#aaaaaa] mb-8">
                Members don't wait for the roadmap. They build it.
              </p>
              
              <div className="space-y-6 mb-8">
                <div>
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    INTELLIGENCE EXCHANGE
                  </p>
                  <p className="text-sm text-[#aaaaaa]">
                    Anonymized cross-industry threat briefings, every four months. Members brief us. We brief members. The loop is closed.
                  </p>
                </div>
                <div>
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    DESIGN PARTNERSHIPS
                  </p>
                  <p className="text-sm text-[#aaaaaa]">
                    Select members co-develop custom evaluation logic: sector-specific demographic bias rulesets, proprietary risk matrix alignment, and evaluation criteria built to your jurisdiction and tolerance thresholds. Terms negotiated individually.
                  </p>
                </div>
                <div>
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    ACCESS TERMS
                  </p>
                  <p className="text-sm text-[#aaaaaa]">
                    Sovereign Vault tier exclusively. Application-only. Seven seats maximum. Wave 1 closes August 2, 2026.
                  </p>
                </div>
              </div>
              
              <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-6">
                FIVE SEATS REMAINING
              </p>
              
              <a 
                href="[VANGUARD_INTAKE_URL]"
                className="inline-block px-8 py-3 bg-[#e6ce7e] text-[#090909] hover:bg-opacity-90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
              >
                APPLY FOR VANGUARD →
              </a>
              <p className="text-sm text-[#666666] mt-4">
                Access is negotiated during Sovereign Vault onboarding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: SOVEREIGN ONBOARDING */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            THE PROCESS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            How Sovereign Vault Onboarding Works.
          </h2>
          <p className="text-[#aaaaaa] mb-16">
            This is not a sign-up flow. It is an intake process designed to establish mutual fit before infrastructure access is granted.
          </p>
          
          <div className="space-y-12 text-left">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="border-t border-[#355663] pt-8">
                <p className="text-[#e6ce7e] text-4xl font-bold mb-4">{num.toString().padStart(2, '0')}</p>
                {num === 1 && (
                  <>
                    <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                      APPLICATION
                    </p>
                    <p className="text-[#aaaaaa]">
                      Submit your organization's AI inventory and primary compliance exposure. We review within five business days.
                    </p>
                  </>
                )}
                {num === 2 && (
                  <>
                    <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                      ARCHITECTURE REVIEW
                    </p>
                    <p className="text-[#aaaaaa]">
                      A technical review of your AI system topology against the Interceptor enforcement model. No NDAs required at this stage.
                    </p>
                  </>
                )}
                {num === 3 && (
                  <>
                    <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                      SOVEREIGN ONBOARDING
                    </p>
                    <p className="text-[#aaaaaa]">
                      Dedicated infrastructure provisioning, VLT initialization, and policy mapping against your active regulatory obligations.
                    </p>
                  </>
                )}
                {num === 4 && (
                  <>
                    <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                      ENFORCEMENT ACTIVE
                    </p>
                    <p className="text-[#aaaaaa]">
                      Interceptor goes live. Your evidentiary chain begins. Wave 1 clients are enforcement-ready before August 2, 2026.
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
          
          <a 
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block mt-12 px-8 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e] hover:text-[#090909] transition-colors duration-300 text-sm tracking-wider uppercase"
          >
            BEGIN THE PROCESS →
          </a>
        </div>
      </section>

      {/* SECTION 9: CLOSING CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            THE WINDOW
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Wave 1 Arrives August 2, 2026.
          </h2>
          <p className="text-[#aaaaaa] mb-12 max-w-2xl mx-auto">
            The organizations that will survive the compliance storm are already building the forensic record that proves good-faith compliance before enforcement begins. The Interceptor is available now.
          </p>
          <a 
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block px-10 py-4 bg-[#e6ce7e] text-[#090909] hover:bg-opacity-90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
          >
            BEGIN SOVEREIGN VAULT ONBOARDING →
          </a>
          <div className="mt-8">
            <a 
              href="/architecture"
              className="inline-block px-8 py-3 border border-[#355663] text-[#e6ce7e] hover:bg-[#355663] transition-colors duration-300 text-sm tracking-wider uppercase"
            >
              VIEW THE ARCHITECTURE →
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
