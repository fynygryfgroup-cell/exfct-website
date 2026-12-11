'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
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
    <div className="w-full max-w-6xl mx-auto px-6 md:px-10 py-6 space-y-6 select-none">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <p className="text-[10px] tracking-[0.25em] text-[#c8a04e] uppercase mb-1">
            STEP 02 OF {tier.id === 'builder' || tier.id === 'emergent' ? '03' : '02'} — RUNTIME ENFORCEMENT &amp; EXPANSIONS
          </p>
          <h1 className="text-xl md:text-2xl font-thin tracking-[0.18em] text-white uppercase">
            CONFIGURE CAPABILITIES FOR {tier.name}
          </h1>
        </div>

        <Link
          href="/plans"
          className="text-[10px] tracking-[0.2em] text-white/60 hover:text-[#c8a04e] uppercase"
        >
          ← CHANGE BASE TIER
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Capability Modules */}
        <div className="lg:col-span-8 space-y-4">
          {tier.id === 'builder' ? (
            <div className="p-6 border border-white/15 bg-[#0b0a12] space-y-3">
              <p className="text-xs tracking-[0.2em] text-[#c8a04e] uppercase">
                BUILDER SELF-SERVE ENVELOPE
              </p>
              <p className="text-sm font-light text-white/80 leading-relaxed">
                Builder operates as a clean, out-of-band Record logging floor (50,000 requests/mo, 5M tokens/mo, 30-day rolling retention). Inline Clearance gateways, Tribunal runtime guards, and Forensic discovery modules unlock starting at Emergent and Firm.
              </p>
              <p className="text-xs font-light text-white/55">
                Continue to the next step to review early-stage cooperative relief options for startups, solopreneurs, and small teams before confirming your order.
              </p>
            </div>
          ) : (
            <>
              {/* 1. Clearance */}
              {tier.clearanceMonthlyUsd !== null && (
                <div
                  onClick={() => setClearance(!clearance)}
                  className={`cursor-pointer p-5 border transition-colors ${
                    clearance
                      ? 'border-[#c8a04e] bg-[#0f0e1c]'
                      : 'border-white/15 bg-[#0b0a12] hover:border-white/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-[0.2em] text-[#c8a04e] uppercase">
                        CLEARANCE — IN-PATH PERIMETER GATEWAY
                      </p>
                      <p className="text-xs font-light text-white/75 mt-1.5 leading-relaxed">
                        Inline reverse proxy screening prompts and completions against Regulation Registry policy packs before delivery. Halts PII/PHI exposure and enforces human-in-the-loop holds.
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-light text-white">
                        +{formatMoney(tier.clearanceMonthlyUsd, currency, billing)}
                        <span className="text-[10px] text-white/50">
                          {billing === 'monthly' ? '/mo' : '/yr'}
                        </span>
                      </p>
                      <span className="inline-block mt-2 px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase border border-white/25 text-white">
                        {clearance ? 'SELECTED' : 'ADD CLEARANCE'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Tribunal 1 (GA) + Tribunal 2 & 3 (Late-Stage Beta Pre-Order) */}
              <div className="p-5 border border-white/15 bg-[#0b0a12] space-y-4">
                <div>
                  <p className="text-xs tracking-[0.2em] text-[#c8a04e] uppercase">
                    TRIBUNAL — AUTONOMOUS AGENT RUNTIME GUARD
                  </p>
                  <p className="text-xs font-light text-white/70 mt-1 leading-relaxed">
                    Embedded SDK guard operating inside autonomous agent loops—outside the model context window—to evaluate and gate tool calls, database mutations, and memory changes before execution.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {TRIBUNAL_TIERS.map((trib) => {
                    const isGA = trib.id === 'tribunal_1';
                    const isEligibleForGA = isGA && (tier.id === 'firm' || tier.id === 'enterprise' || tier.id === 'sovereign');
                    const isSelectedGA = isGA && tribunal1;
                    const betaId = trib.id === 'tribunal_2' || trib.id === 'tribunal_3' ? trib.id : null;
                    const isSelectedBeta = betaId !== null && tribunalBetaInterest === betaId;

                    return (
                      <div
                        key={trib.id}
                        className={`p-3.5 border flex flex-col justify-between ${
                          isSelectedGA || isSelectedBeta
                            ? 'border-[#c8a04e] bg-black/60'
                            : 'border-white/10 bg-black/30'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[10px] tracking-[0.16em] text-white uppercase">
                              {trib.code}
                            </span>
                          </div>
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

                        <div className="pt-3 mt-3 border-t border-white/10">
                          {isGA ? (
                            isEligibleForGA ? (
                              <button
                                type="button"
                                onClick={() => setTribunal1(!tribunal1)}
                                className="w-full py-1.5 text-[10px] tracking-[0.16em] uppercase border border-white/25 text-white hover:border-[#c8a04e]"
                              >
                                {tribunal1
                                  ? 'SELECTED (+$3,500/MO)'
                                  : `ADD OBSERVE (+${formatMoney(3500, currency, billing)})`}
                              </button>
                            ) : (
                              <p className="text-[10px] text-white/40 uppercase tracking-wider">
                                Available on Firm &amp; above
                              </p>
                            )
                          ) : (
                            betaId && (
                              <button
                                type="button"
                                onClick={() =>
                                  setTribunalBetaInterest(isSelectedBeta ? 'none' : betaId)
                                }
                                className="w-full py-1.5 text-[10px] tracking-[0.16em] uppercase border border-[#c8a04e]/60 text-[#c8a04e] hover:bg-[#c8a04e] hover:text-[#090909] transition-colors"
                              >
                                {isSelectedBeta
                                  ? 'BETA INTEREST REGISTERED ✓'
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
                  className={`p-4 border ${
                    tier.forensicMode === 'included' || forensic
                      ? 'border-[#c8a04e] bg-[#0f0e1c]'
                      : 'border-white/15 bg-[#0b0a12]'
                  } ${tier.forensicMode === 'addon' ? 'cursor-pointer' : ''}`}
                >
                  <p className="text-[11px] tracking-[0.18em] text-[#c8a04e] uppercase">
                    FORENSIC DISCOVERY
                  </p>
                  <p className="text-[11px] font-light text-white/70 mt-1.5 leading-relaxed">
                    Incident reconstruction, causal-chain export, and litigation discovery packets.
                  </p>
                  <p className="text-[10px] tracking-[0.16em] text-white uppercase mt-3">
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
                  className={`p-4 border ${
                    tier.dedicatedMode === 'included' || dedicated
                      ? 'border-[#c8a04e] bg-[#0f0e1c]'
                      : 'border-white/15 bg-[#0b0a12]'
                  } ${tier.dedicatedMode === 'addon' ? 'cursor-pointer' : ''}`}
                >
                  <p className="text-[11px] tracking-[0.18em] text-[#c8a04e] uppercase">
                    DEDICATED NODE
                  </p>
                  <p className="text-[11px] font-light text-white/70 mt-1.5 leading-relaxed">
                    Single-tenant isolated Record &amp; VLT infrastructure with zero shared compute.
                  </p>
                  <p className="text-[10px] tracking-[0.16em] text-white uppercase mt-3">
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
                  className={`p-4 border ${
                    customBranding ? 'border-[#c8a04e] bg-[#0f0e1c]' : 'border-white/15 bg-[#0b0a12]'
                  } ${tier.brandingMode === 'addon' ? 'cursor-pointer' : ''}`}
                >
                  <p className="text-[11px] tracking-[0.18em] text-[#c8a04e] uppercase">
                    INTERNAL BRANDING
                  </p>
                  <p className="text-[11px] font-light text-white/70 mt-1.5 leading-relaxed">
                    Your corporate domain and mark on internal portals and exports (not for resale).
                  </p>
                  <p className="text-[10px] tracking-[0.16em] text-white uppercase mt-3">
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
        </div>

        {/* Right 4 Cols: Summary & Next Step */}
        <div className="lg:col-span-4 border border-white/15 bg-[#0b0a12] p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase">
              LICENSE CONFIGURATION SUMMARY
            </p>
            <div className="border-b border-white/10 pb-3">
              <p className="text-lg font-thin tracking-[0.18em] text-white uppercase">
                {tier.name} ({billing.toUpperCase()})
              </p>
              <p className="text-2xl font-light text-white mt-1">
                {formatMoney(totalMonthlyUsd, currency, billing)}
                <span className="text-xs text-white/50 ml-1">
                  {billing === 'monthly' ? '/mo' : '/yr'}
                </span>
              </p>
            </div>

            <ul className="space-y-2 text-xs font-light text-white/75">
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
            className="w-full py-3.5 px-4 border border-[#c8a04e] bg-[#c8a04e] text-[#090909] text-xs tracking-[0.22em] uppercase hover:bg-transparent hover:text-[#c8a04e] transition-colors"
          >
            {tier.id === 'builder' || tier.id === 'emergent'
              ? 'CONTINUE TO EARLY-STAGE OPTIONS →'
              : 'PROCEED TO CONNECT ORDER CONFIRMATION →'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CapabilitiesPage() {
  return (
    <Suspense fallback={<div className="p-10 text-xs tracking-widest text-white/50">LOADING...</div>}>
      <CapabilitiesContent />
    </Suspense>
  );
}