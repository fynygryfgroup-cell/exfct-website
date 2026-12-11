'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  PLAN_TIERS,
  CURRENCY_RATES,
  BillingCadence,
  CurrencyCode,
  PlanTierId,
  formatMoney,
} from '@/lib/plans';

export default function PlansStepOnePage() {
  const router = useRouter();
  const [selectedTierId, setSelectedTierId] = useState<PlanTierId>('emergent');
  const [inspectedTierId, setInspectedTierId] = useState<PlanTierId>('emergent');
  const [billing, setBilling] = useState<BillingCadence>('monthly');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const activeTier = PLAN_TIERS.find((t) => t.id === inspectedTierId) || PLAN_TIERS[1];

  const handleContinue = (tierId: PlanTierId) => {
    const params = new URLSearchParams({
      tier: tierId,
      billing,
      currency,
    });
    router.push(`/plans/capabilities?${params.toString()}`);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between px-6 md:px-10 py-4 select-none overflow-hidden">
      {/* Compact Header & Controls Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <p className="text-[10px] tracking-[0.25em] text-[#c8a04e] uppercase mb-1">
            STEP 01 OF 03 — BASE INFRASTRUCTURE & CAPACITY
          </p>
          <h1 className="text-xl md:text-2xl font-thin tracking-[0.18em] text-white uppercase">
            SELECT YOUR RECORD FOUNDATION
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Cadence Toggle */}
          <div className="flex border border-white/20">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-colors ${
                billing === 'monthly'
                  ? 'bg-[#c8a04e] text-[#090909]'
                  : 'bg-transparent text-white/70 hover:text-white'
              }`}
            >
              MONTHLY
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-colors ${
                billing === 'annual'
                  ? 'bg-[#c8a04e] text-[#090909]'
                  : 'bg-transparent text-white/70 hover:text-white'
              }`}
            >
              ANNUAL (10× · 2 MO FREE)
            </button>
          </div>

          {/* Currency Selector */}
          <div className="flex border border-white/15">
            {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-2 py-1.5 text-[10px] tracking-[0.15em] uppercase transition-colors ${
                  currency === code
                    ? 'border border-[#c8a04e] text-[#c8a04e]'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main 65% / 35% Split Layout with Floating Spec Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 items-start">
        {/* LEFT 65% (8 cols): 2x3 Tier Card Matrix */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {PLAN_TIERS.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            const isInspected = inspectedTierId === tier.id;

            return (
              <div
                key={tier.id}
                onMouseEnter={() => setInspectedTierId(tier.id)}
                onClick={() => {
                  setSelectedTierId(tier.id);
                  setInspectedTierId(tier.id);
                }}
                className={`cursor-pointer flex flex-col justify-between p-6 border transition-colors ${
                  isSelected
                    ? 'border-[#c8a04e] bg-[#0f0e1c]'
                    : isInspected
                    ? 'border-white/35 bg-[#0c0b14]'
                    : 'border-white/10 bg-[#090909] hover:border-white/25'
                }`}
              >
                <div>
                  {/* Scaled to ENTERPRISE height ceiling (~1.67x) for uniform row alignment */}
                  <div className="min-h-[3.5rem] flex items-start">
                    <span className="text-xl font-thin tracking-[0.18em] text-white uppercase leading-tight">
                      {tier.name}
                    </span>
                  </div>

                  {/* Price moved lower and scaled ~1.33x */}
                  <div className="mt-3 mb-6">
                    <span className="text-[32px] leading-none font-light text-white tracking-tight">
                      {formatMoney(tier.monthlyUsd, currency, billing)}
                    </span>
                    <span className="text-xs text-white/50 ml-1.5">
                      {billing === 'monthly' ? '/mo' : '/yr'}
                    </span>
                  </div>

                  {/* +2px descriptor aligned on a consistent baseline */}
                  <p className="text-[14px] font-light text-white/70 leading-snug min-h-[2.75rem]">
                    {tier.tagline}
                  </p>
                </div>

                <div className="mt-6">
                  {tier.isSelfServe && (
                    <div className="mb-3">
                      <span className="inline-block text-[9px] tracking-[0.18em] text-[#c8a04e] uppercase border border-[#c8a04e]/45 px-2 py-1">
                        SELF-SERVE
                      </span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-light text-white/60">
                    <span>{tier.requestsPerMo} req/mo</span>
                    <span className="text-white/85">{tier.tokensPerMo} tokens</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT 35% (4 cols): Floating Tier Specification & Fit Rail */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start border border-white/15 bg-[#0b0a12] p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4 overflow-y-auto pr-1">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#c8a04e] uppercase">
                  TIER SPECIFICATION & FIT
                </p>
                <h2 className="text-lg font-thin tracking-[0.2em] text-white uppercase mt-0.5">
                  {activeTier.name}
                </h2>
              </div>
              <div className="text-right">
                <p className="text-sm font-light text-white">
                  {formatMoney(activeTier.monthlyUsd, currency, billing)}
                  <span className="text-[10px] text-white/50">
                    {billing === 'monthly' ? '/mo' : '/yr'}
                  </span>
                </p>
                <p className="text-[10px] text-white/45 uppercase tracking-wider">
                  {activeTier.slaLevel}
                </p>
              </div>
            </div>

            {/* Key Envelope Specs */}
            <div className="grid grid-cols-2 gap-y-2 text-xs font-light border-b border-white/10 pb-3">
              <span className="text-white/50">Requests / mo</span>
              <span className="text-right text-white">{activeTier.requestsPerMo}</span>

              <span className="text-white/50">Token volume / mo</span>
              <span className="text-right text-white">{activeTier.tokensPerMo}</span>

              <span className="text-white/50">Registry checks / mo</span>
              <span className="text-right text-white">{activeTier.registryChecksPerMo}</span>

              <span className="text-white/50">Evidentiary floor</span>
              <span className="text-right text-white">{activeTier.retentionLabel}</span>
            </div>

            {/* Less Than / More Than Decision Guidance */}
            <div className="space-y-2.5 text-xs font-light">
              <div className="p-3 border border-white/10 bg-black/40">
                <p className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase mb-1">
                  IF YOU DO LESS THAN THIS
                </p>
                <p className="text-white/75 leading-relaxed">{activeTier.lessThanRule}</p>
              </div>

              <div className="p-3 border border-white/10 bg-black/40">
                <p className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase mb-1">
                  IF YOU DO MORE THAN THIS
                </p>
                <p className="text-white/75 leading-relaxed">{activeTier.moreThanRule}</p>
              </div>
            </div>

            <p className="text-[11px] font-light text-white/55 leading-relaxed">
              Next step: configure real-time <span className="text-white">Clearance</span> edge
              enforcement, <span className="text-white">Tribunal</span> agent runtime guards (including
              Tribunal 2 & 3 late-stage beta), and <span className="text-white">Forensic</span>{' '}
              discovery modules.
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2.5">
            <button
              type="button"
              onClick={() => handleContinue(selectedTierId)}
              className="w-full py-3 px-4 border border-[#c8a04e] bg-[#c8a04e] text-[#090909] text-xs tracking-[0.22em] uppercase hover:bg-transparent hover:text-[#c8a04e] transition-colors"
            >
              CONTINUE WITH {selectedTierId.toUpperCase()} →
            </button>

            <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-white/55 uppercase pt-1">
              <Link href="/early-access" className="hover:text-[#c8a04e] transition-colors">
                10-DAY SANDBOX ($0)
              </Link>
              <Link
                href="/plans/programs?track=channel"
                className="hover:text-[#c8a04e] transition-colors"
              >
                PARTNER & RESELLER TRACKS →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Legal / FX Footnote */}
      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between text-[10px] text-white/45 font-light">
        <span>
          All contracts, invoices, and payments are denominated and settled in United States Dollars (USD). Local currency figures are indicative estimates.
        </span>
        <span>© 2026 CIVITAS GROUP LLC d/b/a EXFCT</span>
      </div>
    </div>
  );
}