"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import RiskCalculator from "@/components/marketing/RiskCalculator"
import { RECORD_TIERS, TIER_DESCRIPTIONS, formatUSD, planCode } from "@/lib/plans"

function InterceptorAddOn() {
  return (
    <div className="border border-prague-gold/20 p-8">
      <div className="mb-5 inline-flex border border-prague-gold px-3 py-1 font-montserrat text-[10px] font-light uppercase tracking-[0.15em] text-prague-gold">
        WAITLIST · DEPLOYS Q4 2026
      </div>

      <h2 className="font-montserrat text-lg font-light tracking-[0.05em] uppercase">
        Interceptor Enforcement Overlay
      </h2>

      <p className="font-montserrat text-sm text-prague-bone/50 mt-4">
        Interceptor is future state. It carries no pricing until general availability.
      </p>

      <p className="mt-6 font-montserrat text-sm font-light text-prague-bone/60 max-w-2xl">
        Join the waitlist to reserve enforcement against any record tier before Wave 1 arrives.
      </p>

      <a href="/interceptor" className="prague-btn mt-8">
        <span className="a-btn-line" />
        JOIN THE WAITLIST →
      </a>

      <p className="mt-6 font-montserrat text-xs font-light text-prague-bone/50">
        Sector modules: RTFCT HIPAA · RTFCT FINANCE · RTFCT LEGAL
      </p>
    </div>
  )
}

function CalculatorGate() {
  const searchParams = useSearchParams()
  const showCalculator = searchParams.get("calculator") === "true"
  if (!showCalculator) return null
  return <RiskCalculator />
}

export default function DeployPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly")

  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      {/* SECTION 1: URGENCY HEADER */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-montserrat text-5xl lg:text-6xl font-light mb-6 leading-tight">
            Your AI systems are generating evidence right now.
          </h1>
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 max-w-2xl mx-auto">
            The question is whether that record is yours - or a liability waiting to be discovered.
          </p>
        </div>
      </section>

      {/* SECTION 2: QUALIFICATION COPY */}
      <section className="py-16 px-8 lg:px-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-prague-bone/70 mb-8 leading-relaxed">
            RTFCT is not software. It is a commitment layer. Before you select a tier, an Architecture Review maps your AI inventory, regulatory exposure, and retention requirements.
          </p>
          <p className="text-lg text-prague-bone/70 leading-relaxed">
            Every tier includes the same structural coverage guarantees. What changes is scale, isolation, and dedicated capacity.
          </p>
        </div>
      </section>

      {/* SECTION 3: RECORD PLANS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center mb-16">
            <p className="font-montserrat text-sm text-prague-bronze tracking-wider uppercase mb-6">
              RECORD PLANS
            </p>
            <h2 className="font-montserrat text-4xl lg:text-5xl font-light text-center mb-8">
              Infrastructure commitment ladder
            </h2>

            {/* Billing Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`font-montserrat font-light text-sm tracking-[0.1em] uppercase px-4 py-2 transition-colors duration-200 ${billingPeriod === "monthly"
                  ? "text-prague-gold border-b-2 border-prague-gold"
                  : "text-prague-bone/50 hover:text-prague-bone/70"
                  }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`font-montserrat font-light text-sm tracking-[0.1em] uppercase px-4 py-2 transition-colors duration-200 ${billingPeriod === "yearly"
                  ? "text-prague-gold border-b-2 border-prague-gold"
                  : "text-prague-bone/50 hover:text-prague-bone/70"
                  }`}
              >
                Annual
                <span className="ml-2 text-xs text-prague-gold/70">Save 17%</span>
              </button>
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center mb-12 space-y-2">
            <p className="font-montserrat text-sm font-light text-prague-bone/60">
              All tiers include 1,095-day immutable retention as the constitutional floor.
            </p>
            <p className="font-montserrat text-sm font-light text-prague-gold">
              36-month minimum commitment. Billed monthly or annually.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RECORD_TIERS.map((plan) => (
              <div
                key={plan.base}
                data-plan-code={planCode(plan.base, billingPeriod)}
                className="border border-prague-gold/20 bg-transparent p-8 flex flex-col"
              >
                <h2 className="font-montserrat text-2xl font-light mb-2">{plan.name}</h2>
                <p className="font-montserrat text-3xl font-light mb-1">
                  {formatUSD(billingPeriod === "monthly" ? plan.monthly : plan.yearly)}
                  <span className="text-base font-light text-prague-bone/50 ml-1">
                    / {billingPeriod === "monthly" ? "mo" : "yr"}
                  </span>
                </p>
                {billingPeriod === "yearly" ? (
                  <p className="font-montserrat text-sm text-prague-bone/40 mb-6">
                    {formatUSD(plan.monthly)} / month, discounted 17 percent
                  </p>
                ) : (
                  <p className="font-montserrat text-sm text-prague-bone/40 mb-6">
                    Billed monthly. Switch to annual and save 17%.
                  </p>
                )}
                <p className="text-sm text-prague-bone/50 mb-6 flex-grow">
                  {TIER_DESCRIPTIONS[plan.base]}
                </p>
                <p className="font-montserrat text-[11px] font-light text-prague-bone/50 mb-2">
                  {plan.records} records · {plan.systems} systems · {plan.seats} seats
                </p>
                <p className="font-montserrat text-[11px] font-light text-prague-bone/50 mb-8">
                  36-month minimum commitment. Billed monthly or annually.
                </p>
                <a href={`/checkout?plan=${plan.base}`} className="prague-btn">
                  <span className="a-btn-line" />
                  BEGIN ONBOARDING →
                </a>
              </div>
            ))}
          </div>

          <p className="text-center font-montserrat text-[10px] text-prague-bone/40 mt-12">
            Every tier is provisioned on Verified Ledger Technology. Commitment terms confirmed during your Architecture Review.
          </p>
        </div>
      </section>

      {/* SECTION 4: INTERCEPTOR ADD-ON */}
      <section id="interceptor" className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto">
          <p className="font-montserrat text-sm text-prague-bronze tracking-wider uppercase mb-6 text-center">
            FUTURE STATE
          </p>
          <div className="flex flex-col items-center mb-12">
            <h2 className="font-montserrat text-3xl lg:text-4xl font-light text-center">
              Interceptor - inference-time enforcement
            </h2>
            <p className="mt-4 font-montserrat text-sm text-prague-bone/50 text-center max-w-2xl">
              The Interceptor is an enforcement overlay, not a standalone tier. It deploys Q4 2026 and is waitlist only — no pricing is published before general availability.
            </p>
          </div>

          <InterceptorAddOn />
        </div>
      </section>

      {/* RISK CALCULATOR (conditional on ?calculator=true) */}
      <Suspense fallback={null}>
        <CalculatorGate />
      </Suspense>

      {/* SECTION 5: VANGUARD COHORT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="border border-prague-gold/30 p-12 text-center">
            <h2 className="font-montserrat text-3xl lg:text-4xl font-light mb-6">
              Vanguard Cohort - 5 seats remaining
            </h2>
            <p className="text-lg text-prague-bone/60 mb-4 leading-relaxed">
              Seven organizations will define how sovereign AI infrastructure operates at scale. Vanguard members co-author policy templates, receive dedicated architecture support, and hold founding governance standing.
            </p>
            <p className="font-montserrat text-sm font-light text-prague-gold mb-8">
              Vanguard membership is included with Sovereign Vault. No additional cost.
            </p>
            <a href="/vanguard" className="prague-btn">
              <span className="a-btn-line" />
              APPLY FOR VANGUARD →
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
