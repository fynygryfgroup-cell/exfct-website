'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PageBanner } from '@/components/templates';
import { EARLY_STAGE_OPTIONS, EarlyStageCategory } from '@/lib/plans';

function ProgramsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const tierId = searchParams.get('tier') || 'emergent';
  const track = searchParams.get('track');
  const isEarlyStageFlow = track !== 'channel' && (tierId === 'builder' || tierId === 'emergent');

  const [selectedCategory, setSelectedCategory] = useState<EarlyStageCategory | 'standard'>('standard');
  const [projectNote, setProjectNote] = useState('');

  const handleProceedToConnect = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('from', 'guided');
    if (selectedCategory !== 'standard') {
      params.set('earlyStage', selectedCategory);
    }
    if (projectNote.trim()) {
      params.set('cooperativeNote', projectNote.trim().slice(0, 240));
    }
    router.push(`/commit?${params.toString()}`);
  };

  return (
    <main className="min-h-full bg-[#050505] font-montserrat text-white pb-28 select-none">
      {/* T2 Banner matching /product/record, /plans, and /plans/capabilities */}
      <PageBanner
        size="sub"
        eyebrow="Programs"
        title={isEarlyStageFlow ? 'BUILDING AS A SMALL SHOP?' : 'PARTNER & RESELLER TRACKS'}
        tagline={
          isEarlyStageFlow
            ? 'Cooperative early-stage relief for startups, solopreneurs, and small teams.'
            : 'Channel, white-label reseller, and sovereign strategic partner tracks.'
        }
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 pt-8 space-y-12">
        {isEarlyStageFlow && (
          <section className="space-y-6 border-b border-white/15 pb-12">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-[10px] tracking-[0.22em] text-white/50 uppercase">
                COOPERATIVE EARLY-STAGE & SMALL SHOP TRACK
              </span>
              <Link
                href={`/plans/capabilities?${searchParams.toString()}`}
                className="text-[10px] tracking-[0.2em] text-white/65 hover:text-[#c8a04e] uppercase transition-colors"
              >
                ← BACK TO CAPABILITIES
              </Link>
            </div>

            {/* Founder Cooperative Quote */}
            <blockquote className="p-6 border-l-2 border-[#c8a04e] bg-[#0b0a12] text-sm font-light text-white/85 leading-relaxed">
              “It wasn’t that long ago that we were just starting out. We know the toils and the pain and the exquisite satisfaction when things magically fall into place. So if you’re a small shop, let us know — we oftentimes come up with some wacky ideas about how to help out the newest members on the pitch.”
            </blockquote>

            {/* Three Small-Shop Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {EARLY_STAGE_OPTIONS.map((opt) => {
                const active = selectedCategory === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setSelectedCategory(active ? 'standard' : opt.id)}
                    className={`cursor-pointer p-6 border transition-colors flex flex-col justify-between ${
                      active
                        ? 'border-[#c8a04e] bg-[#0f0e1c]'
                        : 'border-white/15 bg-[#0b0a12] hover:border-white/30'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-base font-thin tracking-[0.18em] text-white uppercase">
                          {opt.title}
                        </h2>
                        <span className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase">
                          {active ? 'SELECTED' : 'SELECT'}
                        </span>
                      </div>
                      <p className="text-xs font-light text-white/65 leading-relaxed">
                        {opt.criteria}
                      </p>
                      <p className="text-xs font-light text-white/85 pt-3 border-t border-white/10 leading-relaxed">
                        {opt.cooperativeNote}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optional Note & Proceed */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-[#0b0a12] border border-white/15 p-6">
              <div className="md:col-span-8 space-y-2">
                <label className="block text-[10px] tracking-[0.2em] text-white/65 uppercase">
                  TELL US WHAT YOU’RE BUILDING (OPTIONAL — ATTACHES TO YOUR CONNECT ORDER)
                </label>
                <input
                  type="text"
                  value={projectNote}
                  onChange={(e) => setProjectNote(e.target.value)}
                  placeholder="e.g., Solo AI safety researcher building verifiable clinical triage..."
                  className="w-full bg-black border border-white/20 px-3.5 py-3 text-xs font-light text-white focus:outline-none focus:border-[#c8a04e]"
                />
              </div>
              <div className="md:col-span-4">
                <button
                  type="button"
                  onClick={handleProceedToConnect}
                  className="w-full py-3 px-4 border border-[#c8a04e] bg-[#c8a04e] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#b58e3e] transition-colors"
                >
                  {selectedCategory === 'standard'
                    ? 'PROCEED AT STANDARD RATE'
                    : 'ATTACH & CONFIRM IN CONNECT'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Three Channel & Reseller Tracks (Always Accessible) */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-[0.25em] text-[#c8a04e] uppercase mb-1.5">
                CHANNEL & ECOSYSTEM PARTNERSHIPS — LIFT AS WE CLIMB
              </p>
              <h2 className="text-xl md:text-2xl font-thin tracking-[0.18em] text-white uppercase">
                THREE STRUCTURED PARTNER & RESELLER TRACKS
              </h2>
            </div>
            {!isEarlyStageFlow && (
              <Link
                href="/plans"
                className="text-[10px] tracking-[0.2em] text-white/65 hover:text-[#c8a04e] uppercase transition-colors"
              >
                ← BACK TO DIRECT PLANS
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Track 1: Referral Partners */}
            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 01 · REFERRAL PARTNERS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  INTRODUCE & EARN
                </h3>
                <p className="text-xs font-light text-white/75 leading-relaxed">
                  Introduce qualified enterprise buyers contracting directly with CIVITAS GROUP LLC at published retail rates and earn a 15% commission on collected first-year Annual Contract Value with zero platform commitment.
                </p>
              </div>
              <Link
                href="/contact?topic=referral-partner"
                className="block text-center py-3 px-4 border border-white/25 text-[10px] tracking-[0.2em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e] transition-colors"
              >
                APPLY FOR REFERRAL TRACK
              </Link>
            </div>

            {/* Track 2: Standard Approved White-Label Resellers */}
            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 02 · WHITE-LABEL RESELLERS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  MANAGED SUB-TENANT PORTAL
                </h3>
                <p className="text-xs font-light text-white/75 leading-relaxed">
                  Consultancies, law firms, and MSPs committing $25,000 USD/yr in platform access unlock full white-label portal deployment (custom CNAME, dedicated KMS root, “Powered by EXFCT” attribution) and wholesale sub-tenant provisioning across Record and Clearance.
                </p>
              </div>
              <Link
                href="/contact?topic=whitelabel-reseller"
                className="block text-center py-3 px-4 border border-white/25 text-[10px] tracking-[0.2em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e] transition-colors"
              >
                REQUEST RESELLER SCHEDULE
              </Link>
            </div>

            {/* Track 3: Founding / Global Sovereign Strategic Partners */}
            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 03 · STRATEGIC BENEFACTORS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  FOUNDING & GLOBAL PARTNERS
                </h3>
                <p className="text-xs font-light text-white/75 leading-relaxed">
                  Invitation-only prepaid wholesale drawdown commitments ($1.5M–$2.5M/yr) unlocking dedicated Sovereign Node clusters, wholesale Tribunal and Forensic resale rights, multi-region deployment, and Lift As We Climb emergent sponsorship.
                </p>
              </div>
              <Link
                href="/contact?topic=strategic-partner"
                className="block text-center py-3 px-4 border border-white/25 text-[10px] tracking-[0.2em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e] transition-colors"
              >
                REQUEST EXECUTIVE BRIEFING
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function ProgramsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-xs tracking-widest text-white/50">LOADING...</div>}>
      <ProgramsContent />
    </Suspense>
  );
}
