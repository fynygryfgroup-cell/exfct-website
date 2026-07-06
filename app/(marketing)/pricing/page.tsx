"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import RiskCalculator from "@/components/marketing/RiskCalculator"

const recordPlans = [
  {
    tier: "Community S",
    code: "community_s",
    monthlyPrice: "$2,400",
    yearlyPrice: "$24,000",
    yearlyMonthlyEquiv: "$2,000",
    monthlyCode: "community_s_monthly",
    yearlyCode: "community_s_yearly",
    description: "Entry-level structural compliance for teams beginning their AI governance journey.",
  },
  {
    tier: "Community M",
    code: "community_m",
    monthlyPrice: "$4,800",
    yearlyPrice: "$48,000",
    yearlyMonthlyEquiv: "$4,000",
    monthlyCode: "community_m_monthly",
    yearlyCode: "community_m_yearly",
    description: "Mid-tier compliance infrastructure for growing AI deployments.",
  },
  {
    tier: "Community L",
    code: "community_l",
    monthlyPrice: "$7,200",
    yearlyPrice: "$72,000",
    yearlyMonthlyEquiv: "$6,000",
    monthlyCode: "community_l_monthly",
    yearlyCode: "community_l_yearly",
    description: "Full-scale community compliance for organizations with significant AI footprint.",
  },
  {
    tier: "Forensic",
    code: "forensic",
    monthlyPrice: "$9,600",
    yearlyPrice: "$96,000",
    yearlyMonthlyEquiv: "$8,000",
    monthlyCode: "forensic_monthly",
    yearlyCode: "forensic_yearly",
    description: "Enhanced evidentiary capabilities with court-ready forensic artifact generation.",
  },
  {
    tier: "Dedicated",
    code: "dedicated",
    monthlyPrice: "$18,000",
    yearlyPrice: "$180,000",
    yearlyMonthlyEquiv: "$15,000",
    monthlyCode: "dedicated_monthly",
    yearlyCode: "dedicated_yearly",
    description: "Isolated infrastructure with dedicated capacity and priority support.",
    highlighted: true,
  },
  {
    tier: "Sovereign Vault",
    code: "sovereign_vault",
    monthlyPrice: "$25,000",
    yearlyPrice: "$250,000",
    yearlyMonthlyEquiv: "$20,833",
    monthlyCode: "sovereign_vault_monthly",
    yearlyCode: "sovereign_vault_yearly",
    description: "Single-tenant sovereign infrastructure with full data residency control.",
  },
]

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
          <h1 className="font-montserrat text-5xl lg:text-6xl font-normal mb-6 leading-tight">
            Your AI Systems Are Generating Evidence Right Now.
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
            Every tier includes the same structural compliance guarantees. What changes is scale, isolation, and dedicated capacity.
          </p>
        </div>
      </section>

      {/* SECTION 3: RECORD PLANS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center mb-16">
            <p className="font-montserrat text-sm text-prague-slate tracking-wider uppercase mb-6">
              RECORD PLANS
            </p>
            <h2 className="font-montserrat text-4xl lg:text-5xl font-normal text-center mb-8">
              Infrastructure Commitment Ladder
            </h2>

            {/* Billing Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`font-montserrat text-sm tracking-wider uppercase px-4 py-2 transition-colors duration-200 ${
                  billingPeriod === "monthly"
                    ? "text-prague-gold border-b-2 border-prague-gold"
                    : "text-prague-bone/50 hover:text-prague-bone/70"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`font-montserrat text-sm tracking-wider uppercase px-4 py-2 transition-colors duration-200 ${
                  billingPeriod === "yearly"
                    ? "text-prague-gold border-b-2 border-prague-gold"
                    : "text-prague-bone/50 hover:text-prague-bone/70"
                }`}
              >
                Yearly
                <span className="ml-2 text-xs text-prague-gold/70">Save 17%</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recordPlans.map((plan) => (
              <div
                key={plan.code}
                data-plan-code={billingPeriod === "monthly" ? plan.monthlyCode : plan.yearlyCode}
                className={`border p-8 flex flex-col ${
                  plan.highlighted
                    ? "border-prague-gold"
                    : "border-prague-slate/30"
                }`}
              >
                <h3 className="font-montserrat text-2xl font-normal mb-2">{plan.tier}</h3>
                <p className="text-3xl font-normal mb-1">
                  {billingPeriod === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                  <span className="text-base font-light text-prague-bone/50 ml-1">
                    / {billingPeriod === "monthly" ? "mo" : "yr"}
                  </span>
                </p>
                {billingPeriod === "yearly" && (
                  <p className="font-montserrat text-sm text-prague-bone/40 mb-6">
                    {plan.yearlyMonthlyEquiv} / month equivalent
                  </p>
                )}
                {billingPeriod === "monthly" && (
                  <p className="font-montserrat text-sm text-prague-bone/40 mb-6">
                    Billed monthly. Switch to yearly and save 17%.
                  </p>
                )}
                <p className="text-sm text-prague-bone/50 mb-8 flex-grow">
                  {plan.description}
                </p>
                <a
                  href="/vanguard"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 border transition-colors duration-300 font-montserrat text-sm tracking-wider uppercase ${
                    plan.highlighted
                      ? "border-prague-gold bg-prague-gold text-prague-obsidian hover:brightness-110"
                      : "border-prague-gold text-prague-gold hover:bg-prague-gold/5"
                  }`}
                >
                  BEGIN ONBOARDING →
                </a>
              </div>
            ))}
          </div>
          
          <p className="text-center font-montserrat text-[10px] text-prague-bone/40 mt-12">
            All tiers include VLT with 1,095-day anchor. Minimum 36-month commitment.
          </p>
        </div>
      </section>

      {/* SECTION 4: INTERCEPTOR ADD-ON */}
      <section id="interceptor" className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-4xl mx-auto">
          <p className="font-montserrat text-sm text-prague-slate tracking-wider uppercase mb-6 text-center">
            ADD-ON
          </p>
          <div className="flex flex-col items-center mb-12">
            <h2 className="font-montserrat text-3xl lg:text-4xl font-normal text-center">
              Interceptor - Inference-Time Enforcement
            </h2>
            <span className="mt-4 font-montserrat text-[11px] tracking-[0.2em] uppercase text-prague-gold border border-prague-gold/40 px-3 py-1">
              Interceptor Core - Pre-Order · US + EU (one platform)
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              data-plan-code="interceptor_monthly"
              className="border border-prague-slate/30 p-8"
            >
              <h3 className="font-montserrat text-xl font-normal mb-2">Monthly</h3>
              <p className="text-2xl font-normal mb-1">
                $5,000<span className="text-base font-light text-prague-bone/50"> base / mo</span>
              </p>
              <p className="font-montserrat text-sm text-prague-bone/40 mb-4">+ $800 per connected AI system</p>
              <p className="text-sm text-prague-bone/50">
                Real-time policy enforcement at inference time. Blocks non-compliant interactions before the AI system responds.
              </p>
            </div>
            <div
              data-plan-code="interceptor_yearly"
              className="border border-prague-gold/50 p-8"
            >
              <h3 className="font-montserrat text-xl font-normal mb-2">Yearly</h3>
              <p className="text-2xl font-normal mb-1">
                $60,000<span className="text-base font-light text-prague-bone/50"> base / yr</span>
              </p>
              <p className="font-montserrat text-sm text-prague-bone/40 mb-4">+ $9,600 per connected AI system / yr</p>
              <p className="text-sm text-prague-bone/50">
                Real-time policy enforcement at inference time. Blocks non-compliant interactions before the AI system responds.
              </p>
            </div>
          </div>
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
            <h2 className="font-montserrat text-3xl lg:text-4xl font-normal mb-6">
              Vanguard Cohort - 5 Seats Remaining
            </h2>
            <p className="text-lg text-prague-bone/60 mb-8 leading-relaxed">
              Seven organizations will define how sovereign AI infrastructure operates at scale. Vanguard members co-author policy templates, receive dedicated architecture support, and hold founding governance standing.
            </p>
            <a
              href="/vanguard"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-prague-gold text-prague-gold hover:bg-prague-gold/5 transition-colors duration-300 font-montserrat text-sm tracking-wider uppercase"
            >
              APPLY FOR VANGUARD →
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
