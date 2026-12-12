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
      {/* Identical Upper Banner matching /plans and /plans/capabilities */}
      <PageBanner
        size="sub"
        eyebrow="Programs"
        title="PROGRAMS & TRACKS"
        tagline="Small-shop program descriptors and partner track descriptors."
      />

      <div className="mx-auto w-full max-w-6xl px-8 lg:px-20 pt-8 space-y-12">
        {isEarlyStageFlow && (
          <section className="space-y-6 border-b border-white/15 pb-12">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-[10px] tracking-[0.22em] text-white/50 uppercase">
                SMALL SHOP DESCRIPTORS
              </span>
              <Link
                href={`/plans/capabilities?${searchParams.toString()}`}
                className="text-[10px] tracking-[0.2em] text-white/65 hover:text-[#c8a04e] uppercase transition-colors"
              >
                ← BACK TO CAPABILITIES
              </Link>
            </div>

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
                        <h2 className="text-lg font-thin tracking-[0.18em] text-white uppercase">
                          {opt.title}
                        </h2>
                        <span className="text-[10px] tracking-[0.18em] text-[#c8a04e] uppercase">
                          {active ? 'SELECTED' : 'SELECT'}
                        </span>
                      </div>
                      <p className="text-sm font-light text-white/75 leading-relaxed">
                        {opt.criteria}
                      </p>
                      <p className="text-xs font-light text-white/65 pt-3 border-t border-white/10 leading-relaxed">
                        {opt.cooperativeNote}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-[#0b0a12] border border-white/15 p-6">
              <div className="md:col-span-8 space-y-2">
                <label className="block text-[10px] tracking-[0.2em] text-white/65 uppercase">
                  PROJECT NOTE (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={projectNote}
                  onChange={(e) => setProjectNote(e.target.value)}
                  placeholder="Optional project descriptor..."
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
                    : 'ATTACH & CONFIRM'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Partner & Reseller Track Descriptors */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 01 · REFERRAL PARTNERS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  INTRODUCE & EARN
                </h3>
                <p className="text-sm font-light text-white/75 leading-relaxed">
                  Enterprise buyer introductions at published retail rates with 15% first-year Annual Contract Value commission.
                </p>
              </div>
              <Link
                href="/contact?topic=referral-partner"
                className="block text-center py-3 px-4 border border-white/25 text-[10px] tracking-[0.2em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e] transition-colors"
              >
                APPLY FOR REFERRAL TRACK
              </Link>
            </div>

            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 02 · WHITE-LABEL RESELLERS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  MANAGED SUB-TENANT PORTAL
                </h3>
                <p className="text-sm font-light text-white/75 leading-relaxed">
                  $25,000 USD/yr platform access commitment with custom CNAME, dedicated KMS root, and sub-tenant provisioning.
                </p>
              </div>
              <Link
                href="/contact?topic=whitelabel-reseller"
                className="block text-center py-3 px-4 border border-white/25 text-[10px] tracking-[0.2em] text-white uppercase hover:border-[#c8a04e] hover:text-[#c8a04e] transition-colors"
              >
                REQUEST RESELLER SCHEDULE
              </Link>
            </div>

            <div className="p-6 border border-white/15 bg-[#0b0a12] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] tracking-[0.2em] text-[#c8a04e] uppercase">
                  TRACK 03 · STRATEGIC BENEFACTORS
                </p>
                <h3 className="text-lg font-thin tracking-[0.16em] text-white uppercase">
                  FOUNDING & GLOBAL PARTNERS
                </h3>
                <p className="text-sm font-light text-white/75 leading-relaxed">
                  $1.5M–$2.5M/yr prepaid wholesale drawdown commitments with dedicated Sovereign Node clusters and multi-region deployment.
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
