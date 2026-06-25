"use client"

export default function DeployPage() {
  return (
    <main className="bg-[#090909] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: URGENCY HEADER */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-light mb-6 leading-tight">
            Your AI Systems Are Generating Evidence Right Now.
          </h1>
          <p className="text-xl lg:text-2xl text-white/60 max-w-2xl mx-auto">
            The question is whether that record is yours - or a liability waiting to be discovered.
          </p>
        </div>
      </section>

      {/* SECTION 2: QUALIFICATION COPY */}
      <section className="py-16 px-8 lg:px-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-white/70 mb-8 leading-relaxed">
            RTFCT is not software. It is a commitment layer. Before you select a tier, an Architecture Review maps your AI inventory, regulatory exposure, and retention requirements.
          </p>
          <p className="text-lg text-white/70 leading-relaxed">
            Every tier includes the same structural compliance guarantees. What changes is scale, isolation, and dedicated capacity.
          </p>
        </div>
      </section>

      {/* SECTION 3: INFRASTRUCTURE COMMITMENT LADDER */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-light text-center mb-16">
            Infrastructure Commitment Ladder
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* TIER 1: COMMUNITY S */}
            <div className="border border-white/10 p-8 flex flex-col">
              <h3 className="text-2xl font-light mb-2">Community S</h3>
              <p className="text-3xl font-light mb-1">$24,000 / year</p>
              <p className="text-sm text-white/40 mb-6">$2,000 / month equivalent</p>
              <p className="text-sm text-white/50 mb-8 flex-grow">
                12-month minimum commitment. VLT with 1,095-day anchor included.
              </p>
              <a
                href="[VANGUARD_INTAKE_URL]"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-sm tracking-wider uppercase"
              >
                BEGIN ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* TIER 2: COMMUNITY M */}
            <div className="border border-white/10 p-8 flex flex-col">
              <h3 className="text-2xl font-light mb-2">Community M</h3>
              <p className="text-3xl font-light mb-1">$48,000 / year</p>
              <p className="text-sm text-white/40 mb-6">$4,000 / month equivalent</p>
              <p className="text-sm text-white/50 mb-8 flex-grow">
                12-month minimum commitment. VLT with 1,095-day anchor included.
              </p>
              <a
                href="[VANGUARD_INTAKE_URL]"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-sm tracking-wider uppercase"
              >
                BEGIN ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* TIER 3: COMMUNITY L */}
            <div className="border border-white/10 p-8 flex flex-col">
              <h3 className="text-2xl font-light mb-2">Community L</h3>
              <p className="text-3xl font-light mb-1">$72,000 / year</p>
              <p className="text-sm text-white/40 mb-6">$6,000 / month equivalent</p>
              <p className="text-sm text-white/50 mb-8 flex-grow">
                12-month minimum commitment. VLT with 1,095-day anchor included.
              </p>
              <a
                href="[VANGUARD_INTAKE_URL]"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-sm tracking-wider uppercase"
              >
                BEGIN ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* TIER 4: FORENSIC */}
            <div className="border border-white/10 p-8 flex flex-col">
              <h3 className="text-2xl font-light mb-2">Forensic</h3>
              <p className="text-3xl font-light mb-1">$96,000 / year</p>
              <p className="text-sm text-white/40 mb-6">$8,000 / month equivalent</p>
              <p className="text-sm text-white/50 mb-8 flex-grow">
                12-month minimum commitment. VLT with 1,095-day anchor included.
              </p>
              <a
                href="[VANGUARD_INTAKE_URL]"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-sm tracking-wider uppercase"
              >
                BEGIN ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* TIER 5: DEDICATED */}
            <div className="border border-white/10 p-8 flex flex-col">
              <h3 className="text-2xl font-light mb-2">Dedicated</h3>
              <p className="text-3xl font-light mb-1">$180,000 / year</p>
              <p className="text-sm text-white/40 mb-6">$15,000 / month equivalent</p>
              <p className="text-sm text-white/50 mb-8 flex-grow">
                12-month minimum commitment. VLT with 1,095-day anchor included.
              </p>
              <a
                href="[VANGUARD_INTAKE_URL]"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-sm tracking-wider uppercase"
              >
                BEGIN ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* TIER 6: SOVEREIGN VAULT */}
            <div className="border border-white/10 p-8 flex flex-col">
              <h3 className="text-2xl font-light mb-2">Sovereign Vault</h3>
              <p className="text-3xl font-light mb-1">$250,000 / year</p>
              <p className="text-sm text-white/40 mb-6">$20,833 / month equivalent</p>
              <p className="text-sm text-white/50 mb-8 flex-grow">
                12-month minimum commitment. VLT with 1,095-day anchor included.
              </p>
              <a
                href="[VANGUARD_INTAKE_URL]"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-sm tracking-wider uppercase"
              >
                BEGIN ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>
          </div>
          
          <p className="text-center text-[10px] text-white/40 mt-12">
            All tiers include VLT with 1,095-day anchor. Minimum 12-month commitment.
          </p>
        </div>
      </section>

      {/* SECTION 4: VANGUARD COHORT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="border border-[#e6ce7e]/30 p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-light mb-6">
              Vanguard Cohort - 5 Seats Remaining
            </h2>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              Seven organizations will define how sovereign AI infrastructure operates at scale. Vanguard members co-author policy templates, receive dedicated architecture support, and hold founding governance standing.
            </p>
            <a
              href="[VANGUARD_INTAKE_URL]"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-sm tracking-wider uppercase"
            >
              APPLY FOR VANGUARD
              <span className="opacity-50">&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: ARCHITECTURE REVIEW CTA */}
      <section className="py-20 px-8 lg:px-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-light mb-4">
            Not sure which tier fits?
          </h2>
          <p className="text-lg text-white/60 mb-8 max-w-2xl mx-auto">
            Book a 30-minute Architecture Review. We map your AI systems, regulatory exposure, and retention requirements before you commit to anything.
          </p>
          <a
            href="[APPOINTMENTS_URL]"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#e6ce7e] text-[#090909] hover:bg-[#e6ce7e]/90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
          >
            BOOK ARCHITECTURE REVIEW
            <span className="opacity-50">&rarr;</span>
          </a>
        </div>
      </section>
    </main>
  )
}
