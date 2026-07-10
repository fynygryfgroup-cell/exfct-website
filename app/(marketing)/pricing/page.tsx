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
    monthlyPrice: "$12,000",
    yearlyPrice: "$120,000",
    yearlyMonthlyEquiv: "$10,000",
    monthlyCode: "forensic_monthly",
    yearlyCode: "forensic_yearly",
    description: "Enhanced evidentiary capabilities with court-ready forensic artifact generation.",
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
    highlighted: true,
  },
]

const RETENTION_ANCHOR = "1,095-Day Retention Anchor"

const INTERCEPTOR_BASE_MONTHLY = 5000
const INTERCEPTOR_PER_AI_SYSTEM_MONTHLY = 800
const INTERCEPTOR_PER_VERTICAL_MONTHLY = 1000

function formatUSD(value: number) {
  return `$${value.toLocaleString("en-US")}`
}

function InterceptorAddOn() {
  const [enabled, setEnabled] = useState(false)
  const [aiSystems, setAiSystems] = useState(1)
  const [verticals, setVerticals] = useState(1)

  const monthlyTotal =
    INTERCEPTOR_BASE_MONTHLY +
    aiSystems * INTERCEPTOR_PER_AI_SYSTEM_MONTHLY +
    verticals * INTERCEPTOR_PER_VERTICAL_MONTHLY

  const clamp = (n: number) => (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0)

  return (
    <div
      data-plan-code="interceptor_monthly"
      data-interceptor-enabled={enabled}
      data-ai-systems={aiSystems}
      data-verticals={verticals}
      data-monthly-total={monthlyTotal}
      className={`border p-8 transition-colors duration-300 ${
        enabled ? "border-prague-gold" : "border-prague-gold/20"
      }`}
    >
      <label className="flex items-center gap-4 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => setEnabled(e.target.checked)}
          className="h-4 w-4 accent-prague-gold"
        />
        <span className="font-montserrat text-lg font-light tracking-[0.05em] uppercase">
          Add Interceptor Enforcement Overlay
        </span>
      </label>

      <p className="font-montserrat text-sm text-prague-bone/50 mt-4">
        Usage-based enforcement overlay. Base {formatUSD(INTERCEPTOR_BASE_MONTHLY)}/mo
        {" + "}
        {formatUSD(INTERCEPTOR_PER_AI_SYSTEM_MONTHLY)}/mo per AI system
        {" + "}
        {formatUSD(INTERCEPTOR_PER_VERTICAL_MONTHLY)}/mo per vertical.
      </p>

      {enabled && (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block font-montserrat text-[11px] tracking-[0.15em] uppercase text-prague-gold mb-2">
              Connected AI Systems
            </label>
            <input
              type="number"
              min={0}
              value={aiSystems}
              onChange={(e) => setAiSystems(clamp(Number(e.target.value)))}
              className="w-full bg-transparent border border-prague-gold/30 focus:border-prague-gold outline-none text-prague-bone font-montserrat px-3 py-2"
            />
            <p className="font-montserrat text-[11px] text-prague-bone/40 mt-2">
              {formatUSD(INTERCEPTOR_PER_AI_SYSTEM_MONTHLY)}/mo each
            </p>
          </div>
          <div>
            <label className="block font-montserrat text-[11px] tracking-[0.15em] uppercase text-prague-gold mb-2">
              Verticals
            </label>
            <input
              type="number"
              min={0}
              value={verticals}
              onChange={(e) => setVerticals(clamp(Number(e.target.value)))}
              className="w-full bg-transparent border border-prague-gold/30 focus:border-prague-gold outline-none text-prague-bone font-montserrat px-3 py-2"
            />
            <p className="font-montserrat text-[11px] text-prague-bone/40 mt-2">
              {formatUSD(INTERCEPTOR_PER_VERTICAL_MONTHLY)}/mo each
            </p>
          </div>
        </div>
      )}

      {enabled && (
        <div className="mt-8 border-t border-prague-gold/20 pt-6 flex items-baseline justify-between">
          <span className="font-montserrat text-sm tracking-[0.1em] uppercase text-prague-bone/60">
            Interceptor Total
          </span>
          <span data-testid="interceptor-total" className="font-montserrat text-3xl font-light text-prague-gold">
            {formatUSD(monthlyTotal)}
            <span className="text-base text-prague-bone/50 ml-1">/ mo</span>
          </span>
        </div>
      )}

      <p className="font-montserrat text-[10px] text-prague-gold tracking-[0.15em] uppercase border border-prague-gold/30 px-3 py-2 mt-8 inline-block">
        {RETENTION_ANCHOR}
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
            <h2 className="font-montserrat text-4xl lg:text-5xl font-light text-center mb-8">
              Infrastructure Commitment Ladder
            </h2>

            {/* Billing Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`font-montserrat font-light text-sm tracking-[0.1em] uppercase px-4 py-2 transition-colors duration-200 ${
                  billingPeriod === "monthly"
                    ? "text-prague-gold border-b-2 border-prague-gold"
                    : "text-prague-bone/50 hover:text-prague-bone/70"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`font-montserrat font-light text-sm tracking-[0.1em] uppercase px-4 py-2 transition-colors duration-200 ${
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
                className="border border-prague-gold/20 bg-transparent p-8 flex flex-col"
              >
                <h3 className="font-montserrat text-2xl font-light mb-2">{plan.tier}</h3>
                <p className="font-montserrat text-3xl font-light mb-1">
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
                <p className="text-sm text-prague-bone/50 mb-6 flex-grow">
                  {plan.description}
                </p>
                <p className="font-montserrat text-[10px] text-prague-gold tracking-[0.15em] uppercase border border-prague-gold/30 px-3 py-2 mb-8">
                  {RETENTION_ANCHOR}
                </p>
                <a
                  href="/vanguard"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-prague-gold text-prague-gold hover:bg-prague-gold/5 transition-colors duration-300 font-montserrat font-light text-sm tracking-[0.1em] uppercase"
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
      <section id="interceptor" className="py-20 px-8 lg:px-20 bg-prague-obsidian">
        <div className="max-w-4xl mx-auto">
          <p className="font-montserrat text-sm text-prague-slate tracking-wider uppercase mb-6 text-center">
            ADD-ON
          </p>
          <div className="flex flex-col items-center mb-12">
            <h2 className="font-montserrat text-3xl lg:text-4xl font-light text-center">
              Interceptor - Inference-Time Enforcement
            </h2>
            <p className="mt-4 font-montserrat text-sm text-prague-bone/50 text-center max-w-2xl">
              The Interceptor is a usage-based enforcement overlay, not a standalone tier. Add it to any RECORD plan during onboarding.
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
