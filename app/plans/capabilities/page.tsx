'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PageBanner } from '@/components/templates';
import {
  BillingCadence,
  CurrencyCode,
  TRIBUNAL_TIERS,
  getTierById,
  formatMoney,
} from '@/lib/plans';

function CapabilitiesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const tierId = searchParams.get('tier') || 'emergent';
  const billing = (searchParams.get('billing') as BillingCadence) || 'monthly';
  const currency = (searchParams.get('currency') as CurrencyCode) || 'USD';

  const tier = getTierById(tierId);

  const [clearance, setClearance] = useState(false);
  const [tribunal1, setTribunal1] = useState(false);
  const [tribunalBetaInterest, setTribunalBetaInterest] = useState<'none' | 'tribunal_2' | 'tribunal_3'>('none');
  const [forensic, setForensic] = useState(false);
  const [dedicated, setDedicated] = useState(false);
  const [customBranding, setCustomBranding] = useState(false);

  const monthlyAddonsUsd =
    (clearance && tier.clearanceMonthlyUsd ? tier.clearanceMonthlyUsd : 0) +
    (tribunal1 && tier.id === 'firm' ? 3500 : 0) +
    (forensic && tier.forensicMode === 'addon' && tier.forensicMonthlyUsd ? tier.forensicMonthlyUsd : 0) +
    (dedicated && tier.dedicatedMode === 'addon' && tier.dedicatedMonthlyUsd ? tier.dedicatedMonthlyUsd : 0) +
    (customBranding && tier.brandingMode === 'addon' && tier.brandingMonthlyUsd ? tier.brandingMonthlyUsd : 0);

  const totalMonthlyUsd = tier.monthlyUsd + monthlyAddonsUsd;

  const handleProceed = () => {
    const params = new URLSearchParams({
      tier: tier.id,
      billing,
      currency,
      clearance: clearance ? '1' : '0',
      tribunal1: tribunal1 ? '1' : '0',
      tribunalBeta: tribunalBetaInterest,
      forensic: forensic || tier.forensicMode === 'included' ? '1' : '0',
      dedicated: dedicated || tier.dedicatedMode === 'included' ? '1' : '0',
      branding: customBranding ? '1' : '0',
      from: 'guided',
    });

    if (tier.id === 'builder' || tier.id === 'emergent') {
      router.push(`/plans/programs?${params.toString()}`);
    } else {
      router.push(`/commit?${params.toString()}`);
    }
  };

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white pb-28 select-none">
      {/* T2 Banner matching /product/record and /plans */}
      <PageBanner
        size="sub"
        eyebrow="Capabilities"
        title={`CONFIGURE ${tier.name}`}
        tagline="Layer real-time Clearance perimeter gating, Tribunal agent runtime guards, and Forensic discovery onto your foundation."
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 pt-8 space-y-8">
        {/* Back Link Row */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <span className="text-[10px] tracking-[0.22em] text-white/50 uppercase">
            FOUNDATION: {tier.name} · {billing.toUpperCase()} ({currency})
          </span>
          <Link
            href="/plans"
            className="text-[10px] tracking-[0.2em] text-white/65 hover:text-[#c8a04e] uppercase transition-colors"
          >
            ← CHANGE BASE TIER
          </Link>
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: Capability Modules */}
          <div className="lg:col-span-8 space-y-5">
            {tier.id === 'builder' ? (
              <div className="p-8 border border-white/15 bg-[#0b0a12] space-y-4">
                <p className="text-xs tracking-[0.22em] text-[#c8a04e] uppercase">
                  BUILDER SELF-SERVE ENVELOPE
                </p>
                <p className="text-sm font-light text-white/80 leading-relaxed">
                  Builder operates as a clean, out-of-band Record logging floor (50,000 requests/mo, 5M tokens/mo, 30-day rolling retention). Inline Clearance gateways, Tribunal runtime guards, and Forensic discovery modules unlock starting at Emergent and Firm.
                </p>
                <p className="text-xs font-light text-white/60 leading-relaxed">
                  Continue to the next step to review early-stage cooperative relief options for startups, solopreneurs, and small teams before confirming your order.
                </p>
              </div>
            ) : (
              <>
                {/* 1. Clearance */}
                {tier.clearanceMonthlyUsd !== null && (
                  <div
                    onClick={() => setClearance(!clearance)}
                    className={`cursor-pointer p-6 border transition-colors ${
                      clearance
                        ? 'border-[#c8a04e] bg-[#0f0e1c]'
                        : 'border-white/15 bg-[#0b0a12] hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="text-xs tracking-[0.22em] text-[#c8a04e] uppercase">
                          CLEARANCE — IN-PATH PERIMETER GATEWAY
                        </p>
                        <p className="text-xs font-light text-white/75 mt-2 leading-relaxed">
                          Inline reverse proxy screening prompts and completions against Regulation Registry policy packs before delivery. Halts PII/PHI exposure and enforces human-in-the-loop holds.
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-base font-light text-white">
                          +{formatMoney(tier.clearanceMonthlyUsd, currency, billing)}
                          <span className="text-[10px] text-white/50 ml-1">
                            {billing === 'monthly' ? '/mo' : '/yr'}
                          </span>
                        </p>
                        <span
                          className={`inline-block mt-2.5 px-3 py-1 text-[10px] tracking-[0.18em] uppercase border transition-colors ${
                            clearance
                              ? 'border-[#c8a04e] text-[#c8a04e]'
                              : 'border-white/25 text-white'
                          }`}
                        >
                          {clearance ? 'SELECTED' : 'ADD CLEARANCE'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Tribunal 1 (GA) + Tribunal 2 & 3 (Late-Stage Beta Pre-Order) */}
                <div className="p-6 border border-white/15 bg-[#0b0a12] space-y-5">
                  <div>
                    <p className="text-xs tracking-[0.22em] text-[#c8a04e] uppercase">
                      TRIBUNAL — AUTONOMOUS AGENT RUNTIME GUARD
                    </p>
                    <p className="text-xs font-light text-white/70 mt-1.5 leading-relaxed">
                      Embedded SDK guard operating inside autonomous agent loops—outside the model context window—to evaluate and gate tool calls, database mutations, and memory changes before execution.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {TRIBUNAL_TIERS.map((trib) => {
                      const isGA = trib.id === 'tribunal_1';
                      const isEligibleForGA = isGA && (tier.id === 'firm' || tier.id === 'enterprise' || tier.id === 'sovereign');
                      const isSelectedGA = isGA && tribunal1;
                      const betaId = trib.id === 'tribunal_2' || trib.id === 'tribunal_3' ? trib.id : null;
                      const isSelectedBeta = betaId !== null && tribunalBetaInterest === betaId;

                      return (
                        <div
                          key={trib.id}
                          className={`p-4 border flex flex-col justify-between ${
                            isSelectedGA || isSelectedBeta
                              ? 'border-[#c8a04e] bg-black/60'
                              : 'border-white/10 bg-black/30'
                          }`}
                        >
                          <div className="space-y-2">
                            <span className="block text-[11px] tracking-[0.18em] text-white uppercase">
                              {trib.code}
                            </span>
                            <p className="text-[10px] text-[#c8a04e] uppercase tracking-wider">
                              {isGA ? 'GENERAL AVAILABILITY' : 'LATE-STAGE BETA PRE-ORDER'}
                            </p>
                            <p className="text-[11px] font-light text-white/70 leading-relaxed">
                              {trib.summary}
                            </p>
                            <p className="text-[10px] font-light text-white/50 pt-1">
                              Pool: {trib.includedSteps} · {trib.evalMode}
                            </p>
                          </div>

                          <div className="pt-3.5 mt-4 border-t border-white/10">
                            {isGA ? (
                              isEligibleForGA ? (
                                <button
                                  type="button"
                                  onClick={() => setTribunal1(!tribunal1)}
                                  className={`w-full py-2 text-[10px] tracking-[0.16em] uppercase border transition-colors ${
                                    tribunal1
                                      ? 'border-[#c8a04e] text-[#c8a04e]'
                                      : 'border-white/25 text-white hover:border-[#c8a04e]'
                                  }`}
                                >
                                  {tribunal1
                                    ? 'SELECTED (+$3,500/MO)'
                                    : `ADD OBSERVE (+${formatMoney(3500, currency, billing)})`}
                                </button>
                              ) : (
                                <p className="text-[10px] text-white/40 uppercase tracking-wider">
                                  Available on Firm & above
                                </p>
                              )
                            ) : (
                              betaId && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setTribunalBetaInterest(isSelectedBeta ? 'none' : betaId)
                                  }
                                  className={`w-full py-2 text-[10px] tracking-[0.16em] uppercase border transition-colors ${
                                    isSelectedBeta
                                      ? 'border-[#c8a04e] bg-[#c8a04e] text-white'
                                      : 'border-[#c8a04e]/60 text-[#c8a04e] hover:bg-[#c8a04e] hover:text-white'
                                  }`}
                                >
                                  {isSelectedBeta
                                    ? 'BETA INTEREST REGISTERED'
                                    : 'EXPRESS BETA INTEREST ($0 NOW)'}
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Forensic, Dedicated Infrastructure & Custom Internal Branding */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Forensic */}
                  <div
                    onClick={() => tier.forensicMode === 'addon' && setForensic(!forensic)}
                    className={`p-5 border flex flex-col justify-between ${
                      tier.forensicMode === 'included' || forensic
                        ? 'border-[#c8a04e] bg-[#0f0e1c]'
                        : 'border-white/15 bg-[#0b0a12]'
                    } ${tier.forensicMode === 'addon' ? 'cursor-pointer' : ''}`}
                  >
                    <div>
                      <p className="text-[11px] tracking-[0.18em] text-[#c8a04e] uppercase">
                        FORENSIC DISCOVERY
                      </p>
                      <p className="text-[11px] font-light text-white/70 mt-2 leading-relaxed">
                        Incident reconstruction, causal-chain export, and litigation discovery packets.
                      </p>
                    </div>
                    <p className="text-[10px] tracking-[0.16em] text-white uppercase mt-4 pt-3 border-t border-white/10">
                      {tier.forensicMode === 'included'
                        ? 'INCLUDED IN TIER'
                        : tier.forensicMode === 'addon'
                        ? forensic
                          ? 'SELECTED (+$2,000/MO)'
                          : `ADD (+${formatMoney(2000, currency, billing)})`
                        : 'FIRM & ABOVE'}
                    </p>
                  </div>

                  {/* Dedicated Infrastructure */}
                  <div
                    onClick={() => tier.dedicatedMode === 'addon' && setDedicated(!dedicated)}
                    className={`p-5 border flex flex-col justify-between ${
                      tier.dedicatedMode === 'included' || dedicated
                        ? 'border-[#c8a04e] bg-[#0f0e1c]'
                        : 'border-white/15 bg-[#0b0a12]'
                    } ${tier.dedicatedMode === 'addon' ? 'cursor-pointer' : ''}`}
                  >
                    <div>
                      <p className="text-[11px] tracking-[0.18em] text-[#c8a04e] uppercase">
                        DEDICATED NODE
                      </p>
                      <p className="text-[11px] font-light text-white/70 mt-2 leading-relaxed">
                        Single-tenant isolated Record & VLT infrastructure with zero shared compute.
                      </p>
                    </div>
                    <p className="text-[10px] tracking-[0.16em] text-white uppercase mt-4 pt-3 border-t border-white/10">
                      {tier.dedicatedMode === 'included'
                        ? 'INCLUDED IN TIER'
                        : tier.dedicatedMode === 'addon'
                        ? dedicated
                          ? 'SELECTED (+$4,500/MO)'
                          : `ADD (+${formatMoney(4500, currency, billing)})`
                        : 'ENTERPRISE & ABOVE'}
                    </p>
                  </div>

                  {/* Custom Internal Branding */}
                  <div
                    onClick={() => tier.brandingMode === 'addon' && setCustomBranding(!customBranding)}
                    className={`p-5 border flex flex-col justify-between ${
                      customBranding ? 'border-[#c8a04e] bg-[#0f0e1c]' : 'border-white/15 bg-[#0b0a12]'
                    } ${tier.brandingMode === 'addon' ? 'cursor-pointer' : ''}`}
                  >
                    <div>
                      <p className="text-[11px] tracking-[0.18em] text-[#c8a04e] uppercase">
                        INTERNAL BRANDING
                      </p>
                      <p className="text-[11px] font-light text-white/70 mt-2 leading-relaxed">
                        Your corporate domain and mark on internal portals and exports (not for resale).
                      </p>
                    </div>
                    <p className="text-[10px] tracking-[0.16em] text-white uppercase mt-4 pt-3 border-t border-white/10">
                      {tier.brandingMode === 'addon'
                        ? customBranding
                          ? 'SELECTED (+$2,000/MO)'
                          : `ADD (+${formatMoney(2000, currency, billing)})`
                        : 'PRACTICE & ABOVE'}
                    </p>
                  </div>
                </div>
              </>
            )}

            <p className="pt-4 border-t border-white/10 text-xs font-light text-white/55 leading-relaxed">
              All contracts, invoices, and payments are denominated and settled in United States Dollars
              (USD). Local currency figures are indicative estimates.
            </p>
          </div>

          {/* Right 4 Cols: Sticky Summary Floater + White-on-Gold CTA */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col justify-between space-y-5">
            <div className="border border-white/15 bg-[#0b0a12] p-6 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <h2 className="text-2xl font-thin tracking-[0.2em] text-white uppercase">
                  {tier.name}
                </h2>
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase mt-1">
                  {billing.toUpperCase()} CADENCE
                </p>
                <div className="mt-3 flex items-baseline">
                  <span className="text-[34px] leading-none font-light text-white tracking-tight">
                    {formatMoney(totalMonthlyUsd, currency, billing)}
                  </span>
                  <span className="text-xs text-white/50 ml-1.5">
                    {billing === 'monthly' ? '/mo' : '/yr'}
                  </span>
                </div>
              </div>

              <div className="w-full pb-2.5 border-b border-white/10">
                <p className="text-sm font-normal tracking-[0.22em] text-[#c8a04e] uppercase">
                  CONFIGURATION SUMMARY
                </p>
              </div>

              <ul className="space-y-2.5 text-xs font-light text-white/75 leading-relaxed">
                <li>• Base Record Envelope: {tier.requestsPerMo} req/mo · {tier.tokensPerMo} tokens</li>
                <li>• Evidentiary Retention: {tier.retentionLabel}</li>
                <li>• Clearance Gateway: {clearance ? 'Included (+)' : 'Not selected'}</li>
                <li>
                  • Tribunal Guard:{' '}
                  {tribunal1
                    ? 'Tribunal 1 (Observe) Active'
                    : tribunalBetaInterest !== 'none'
                    ? `${tribunalBetaInterest.replace('_', ' ').toUpperCase()} Beta Pre-Order Registered`
                    : 'None'}
                </li>
                <li>
                  • Forensic Discovery:{' '}
                  {tier.forensicMode === 'included' || forensic ? 'Included' : 'Not selected'}
                </li>
                <li>
                  • Single-Tenant Isolation:{' '}
                  {tier.dedicatedMode === 'included' || dedicated ? 'Included' : 'Standard multi-tenant'}
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleProceed}
              className="w-full py-3.5 px-4 border border-[#c8a04e] bg-[#c8a04e] text-white text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#b58e3e] transition-colors"
            >
              {tier.id === 'builder' || tier.id === 'emergent'
                ? 'EARLY-STAGE & PARTNER TRACKS'
                : 'PROCEED TO CONNECT ORDER'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CapabilitiesPage() {
  return (
    <Suspense fallback={<div className="p-10 text-xs tracking-widest text-white/50">LOADING...</div>}>
      <CapabilitiesContent />
    </Suspense>
  );
}
