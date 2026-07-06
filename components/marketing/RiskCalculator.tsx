"use client"

import { useState, useMemo } from "react"

interface PlanRecommendation {
  tier: string
  monthlyCode: string
  yearlyCode: string
  monthlyPrice: number
  yearlyPrice: number
}

const planTiers: PlanRecommendation[] = [
  { tier: "Community S", monthlyCode: "community_s_monthly", yearlyCode: "community_s_yearly", monthlyPrice: 2400, yearlyPrice: 24000 },
  { tier: "Community M", monthlyCode: "community_m_monthly", yearlyCode: "community_m_yearly", monthlyPrice: 4800, yearlyPrice: 48000 },
  { tier: "Community L", monthlyCode: "community_l_monthly", yearlyCode: "community_l_yearly", monthlyPrice: 7200, yearlyPrice: 72000 },
  { tier: "Forensic", monthlyCode: "forensic_monthly", yearlyCode: "forensic_yearly", monthlyPrice: 9600, yearlyPrice: 96000 },
  { tier: "Dedicated", monthlyCode: "dedicated_monthly", yearlyCode: "dedicated_yearly", monthlyPrice: 18000, yearlyPrice: 180000 },
  { tier: "Sovereign Vault", monthlyCode: "sovereign_vault_monthly", yearlyCode: "sovereign_vault_yearly", monthlyPrice: 25000, yearlyPrice: 250000 },
]

function recommendPlan(records: number): PlanRecommendation {
  if (records <= 10000) return planTiers[0]
  if (records <= 50000) return planTiers[1]
  if (records <= 150000) return planTiers[2]
  if (records <= 300000) return planTiers[3]
  if (records <= 1000000) return planTiers[4]
  return planTiers[5]
}

const LOG_MIN = Math.log10(10000)
const LOG_MAX = Math.log10(10000000)

function sliderToRecords(value: number): number {
  const logValue = LOG_MIN + (value / 100) * (LOG_MAX - LOG_MIN)
  return Math.round(Math.pow(10, logValue))
}

function recordsToSlider(records: number): number {
  const logValue = Math.log10(records)
  return ((logValue - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 100
}

function formatNumber(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k`
  return n.toString()
}

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

export default function RiskCalculator() {
  const [recordSlider, setRecordSlider] = useState(0)
  const [needInterceptor, setNeedInterceptor] = useState(false)
  const [interceptorSystems, setInterceptorSystems] = useState(1)
  const [billingInterval, setBillingInterval] = useState<"monthly" | "yearly">("yearly")

  const records = useMemo(() => sliderToRecords(recordSlider), [recordSlider])
  const plan = useMemo(() => recommendPlan(records), [records])

  const result = useMemo(() => {
    const recordMonthly = plan.monthlyPrice
    const recordYearly = plan.yearlyPrice

    const interceptorMonthlyBase = 5000
    const interceptorPerSystem = 800
    const interceptorMonthly = needInterceptor
      ? interceptorMonthlyBase + interceptorPerSystem * interceptorSystems
      : 0
    const interceptorYearlyPerSystem = interceptorPerSystem * 12
    const interceptorYearly = needInterceptor
      ? 60000 + interceptorYearlyPerSystem * interceptorSystems
      : 0

    const totalMonthly = recordMonthly + interceptorMonthly
    const totalYearly = recordYearly + interceptorYearly

    return {
      planName: plan.tier,
      planCode: billingInterval === "monthly" ? plan.monthlyCode : plan.yearlyCode,
      recordMonthly,
      recordYearly,
      interceptorMonthly,
      interceptorYearly,
      totalMonthly,
      totalYearly,
    }
  }, [plan, needInterceptor, interceptorSystems, billingInterval])

  const savingsPercent = useMemo(() => {
    if (result.totalMonthly === 0) return 17
    return Math.round(((result.totalMonthly * 12 - result.totalYearly) / (result.totalMonthly * 12)) * 100)
  }, [result.totalMonthly, result.totalYearly])

  const isSovereignVault = plan.tier === "Sovereign Vault"

  return (
    <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
      <div className="max-w-4xl mx-auto">
        <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
          CONFIGURATION TOOL
        </p>
        <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 text-center leading-tight">
          Risk / Pricing Calculator
        </h2>
        <p className="text-prague-bone/60 mb-16 max-w-2xl mx-auto text-center">
          Estimate your infrastructure commitment based on record volume, enforcement requirements, and billing preference.
        </p>

        <div className="space-y-10">
          {/* Slider: Monthly Records */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase">
                Estimated Monthly Records
              </label>
              <span className="font-montserrat text-sm text-prague-gold tracking-wider">
                {formatNumber(records)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={recordSlider}
              onChange={(e) => setRecordSlider(Number(e.target.value))}
              className="w-full h-1 bg-prague-slate/30 appearance-none cursor-pointer accent-prague-gold [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-prague-gold [&::-webkit-slider-thumb]:rounded-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-prague-gold [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-none"
            />
            <div className="flex justify-between mt-1">
              <span className="font-montserrat text-[10px] text-prague-bone/30">10k</span>
              <span className="font-montserrat text-[10px] text-prague-bone/30">10M</span>
            </div>
          </div>

          {/* Toggle: Need Interceptor */}
          <div>
            <div className="flex items-center justify-between">
              <label className="font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase">
                Need INTERCEPTOR?
              </label>
              <button
                onClick={() => setNeedInterceptor(!needInterceptor)}
                className={`w-14 h-7 border transition-colors duration-200 flex items-center px-1 ${
                  needInterceptor
                    ? "bg-prague-gold/20 border-prague-gold"
                    : "bg-transparent border-prague-slate/40"
                }`}
              >
                <div
                  className={`w-5 h-5 transition-all duration-200 ${
                    needInterceptor
                      ? "translate-x-6 bg-prague-gold"
                      : "translate-x-0 bg-prague-slate"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Slider: Interceptor Systems (conditional) */}
          {needInterceptor && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase">
                  Number of AI Systems
                </label>
                <span className="font-montserrat text-sm text-prague-gold tracking-wider">
                  {interceptorSystems}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={50}
                step={1}
                value={interceptorSystems}
                onChange={(e) => setInterceptorSystems(Number(e.target.value))}
                className="w-full h-1 bg-prague-slate/30 appearance-none cursor-pointer accent-prague-gold [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-prague-gold [&::-webkit-slider-thumb]:rounded-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-prague-gold [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-none"
              />
              <div className="flex justify-between mt-1">
                <span className="font-montserrat text-[10px] text-prague-bone/30">1</span>
                <span className="font-montserrat text-[10px] text-prague-bone/30">50</span>
              </div>
            </div>
          )}

          {/* Select: Billing Interval */}
          <div>
            <label className="block font-montserrat text-xs text-prague-bone/50 tracking-wider uppercase mb-3">
              Preferred Billing Interval
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setBillingInterval("monthly")}
                className={`flex-1 px-4 py-3 border font-montserrat text-sm tracking-wider uppercase transition-colors duration-200 ${
                  billingInterval === "monthly"
                    ? "border-prague-gold text-prague-gold"
                    : "border-prague-slate/40 text-prague-bone/50 hover:border-prague-bone/40"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingInterval("yearly")}
                className={`flex-1 px-4 py-3 border font-montserrat text-sm tracking-wider uppercase transition-colors duration-200 ${
                  billingInterval === "yearly"
                    ? "border-prague-gold text-prague-gold"
                    : "border-prague-slate/40 text-prague-bone/50 hover:border-prague-bone/40"
                }`}
              >
                Yearly
                <span className="ml-2 text-xs text-prague-gold/70">Save {savingsPercent}%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Result Card */}
        <div className="mt-12 border-2 border-prague-gold p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-montserrat text-xs text-prague-gold tracking-wider uppercase mb-1">
                RECOMMENDED PLAN
              </p>
              <p className="font-montserrat text-3xl font-normal">{result.planName}</p>
            </div>
            <div className="text-right">
              <p className="font-montserrat text-[10px] text-prague-bone/30 tracking-wider uppercase">
                Lago Plan Code
              </p>
              <p className="font-montserrat text-sm text-prague-bone/40">{result.planCode}</p>
            </div>
          </div>

          <div className="border-t border-prague-slate/20 pt-6 space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="font-montserrat text-[10px] text-prague-bone/40 tracking-wider uppercase mb-1">
                  RECORD Plan
                </p>
                <p className="font-montserrat text-sm text-prague-bone/60">
                  {billingInterval === "monthly"
                    ? `${formatCurrency(result.recordMonthly)}/mo`
                    : `${formatCurrency(result.recordYearly)}/yr`}
                </p>
              </div>
              {needInterceptor && (
                <div>
                  <p className="font-montserrat text-[10px] text-prague-bone/40 tracking-wider uppercase mb-1">
                    INTERCEPTOR Add-on
                  </p>
                  <p className="font-montserrat text-sm text-prague-bone/60">
                    {billingInterval === "monthly"
                      ? `${formatCurrency(result.interceptorMonthly)}/mo`
                      : `${formatCurrency(result.interceptorYearly)}/yr`}
                  </p>
                </div>
              )}
              <div>
                <p className="font-montserrat text-[10px] text-prague-gold tracking-wider uppercase mb-1">
                  TOTAL
                </p>
                <p className="font-montserrat text-xl font-normal text-prague-gold">
                  {billingInterval === "monthly"
                    ? `${formatCurrency(result.totalMonthly)}/mo`
                    : `${formatCurrency(result.totalYearly)}/yr`}
                </p>
              </div>
            </div>

            {billingInterval === "yearly" && result.totalMonthly > 0 && (
              <p className="font-montserrat text-xs text-prague-bone/40">
                {Math.round(((result.totalMonthly * 12 - result.totalYearly) / (result.totalMonthly * 12)) * 100)}% savings vs monthly billing. Estimated monthly equivalent: {formatCurrency(result.totalYearly / 12)}/mo
              </p>
            )}

            <div className="pt-4">
              {isSovereignVault ? (
                <a
                  href="/contact"
                  className="inline-block w-full text-center px-8 py-4 border border-prague-gold text-prague-gold hover:bg-prague-gold/5 transition-colors duration-300 font-montserrat text-sm tracking-wider uppercase"
                >
                  CONTACT SALES →
                </a>
              ) : (
                <a
                  href="/vanguard"
                  className="inline-block w-full text-center px-8 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-medium"
                >
                  DEPLOY THIS CONFIGURATION →
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
