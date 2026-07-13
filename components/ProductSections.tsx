// Static Product page content below the hero (VLT foundation, tiers,
// enforcement, dedicated infra, comparison table, Vanguard). Rendered both on
// the /product route and during the homepage slider's quiet conversion.
export default function ProductSections() {
  return (
    <>
      {/* SECTION 1: THE PRIMARY PRODUCT - SIDECAR CAPTURE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-[#c4a35a] text-sm font-light tracking-widest uppercase mb-4">
              THE PRIMARY PRODUCT
            </p>
            <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
              Sidecar Capture.
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto">
              Sidecar Capture is the product. A lightweight sidecar and SDK injector captures every AI interaction at the point of inference - no proxies, no latency. Each interaction is cryptographically signed and written to the VLT, the storage layer beneath it. The Interceptor is the future enforcement gateway that will sit on top. The order is deliberate: capture first, store immutably, enforce later.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="border border-[#e6ce7e]/30 p-6 text-center">
              <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-3">
                1 · SIDECAR CAPTURE
              </p>
              <p className="text-sm text-white/50">
                The primary product. Captures every interaction at inference, signs it, and hands it to the ledger.
              </p>
            </div>
            <div className="border border-[#e6ce7e]/30 p-6 text-center">
              <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-3">
                2 · VLT
              </p>
              <p className="text-sm text-white/50">
                The storage layer. An append-only, 1,095-day immutable ledger of every captured interaction.
              </p>
            </div>
            <div className="border border-[#355663]/40 p-6 text-center">
              <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-3">
                3 · INTERCEPTOR
              </p>
              <p className="text-sm text-white/50">
                The future gateway. Inference-time enforcement, coming soon, layered on top of capture and storage.
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-20">
            <p className="text-[#c4a35a] text-sm font-light tracking-widest uppercase mb-8 text-center">
              CAPTURE ARCHITECTURE
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'CRYPTOGRAPHIC SIGNING AT THE EDGE',
                  desc: 'Every inference request and response is signed with SHA3-256 at the network edge. Not server-side. Not post-hoc. At the moment of transit.',
                },
                {
                  title: 'ZERO-TRUST EVIDENTIARY CHAIN',
                  desc: 'Each artifact is independently verifiable without trusting the system that generated it. The chain of custody is cryptographic, not organizational.',
                },
                {
                  title: 'LIGHTWEIGHT SIDECAR + SDK',
                  desc: 'Capture deploys as a lightweight sidecar and SDK injector alongside your stack. No proxies, no added latency in the request path.',
                },
              ].map((item, i) => (
                <div key={i} className="border border-[#355663] p-6">
                  <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-3">{item.title}</p>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE STORAGE LAYER - VLT */}
      <section id="vlt" className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-[#c4a35a] text-sm font-light tracking-widest uppercase mb-4">
              THE STORAGE LAYER
            </p>
            <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
              Verified Ledger Technology.
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto">
              VLT is the storage layer beneath Sidecar Capture. Every captured AI interaction is cryptographically signed at the moment of capture - at the point of inference, not after the fact. The record is append-only. There are no gaps, no deletion events, no administrative overrides. The 1,095-day retention floor is not a storage plan. It is a constitutional minimum that exceeds EU AI Act Article 12 logging requirements by design.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
            <div className="border-t-2 border-[#e6ce7e] pt-6">
              <p className="text-[#e6ce7e] text-4xl font-light mb-2">1,095 DAYS</p>
              <p className="text-sm text-white/60">Retention anchor matching EU AI Act Annex I maximum, exceeding Annex III floor by 12 months</p>
            </div>
            <div className="border-t-2 border-[#e6ce7e] pt-6">
              <p className="text-[#e6ce7e] text-4xl font-light mb-2">SHA3-256</p>
              <p className="text-sm text-white/60">Cryptographic signing standard per artifact, FIPS 202 compliant</p>
            </div>
            <div className="border-t-2 border-[#e6ce7e] pt-6">
              <p className="text-[#e6ce7e] text-4xl font-light mb-2">REAL-TIME</p>
              <p className="text-sm text-white/60">No batch processing. No latency on the evidentiary chain.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-4xl mx-auto">
            <div className="border border-[#e6ce7e]/30 p-6 text-center">
              <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-3">
                1,095-DAY IMMUTABLE RETENTION
              </p>
              <p className="text-sm text-white/50">
                The minimum floor across all tiers. No exceptions. Three years of court-ready evidentiary chain.
              </p>
            </div>
            <div className="border border-[#e6ce7e]/30 p-6 text-center">
              <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-3">
                CRYPTOGRAPHIC PROOF AT INFERENCE
              </p>
              <p className="text-sm text-white/50">
                Every interaction signed at the moment of capture. The artifact cannot be altered retroactively. This is the architectural basis for the court-ready claim.
              </p>
            </div>
            <div className="border border-[#e6ce7e]/30 p-6 text-center">
              <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-3">
                FORENSIC ARTIFACT EXPORT
              </p>
              <p className="text-sm text-white/50">
                Structured documentation packages on demand. Designed for DPA audits, litigation holds, and regulatory investigations.
              </p>
            </div>
            <div className="border border-[#e6ce7e]/30 p-6 text-center">
              <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-3">
                AUDIT TRAIL CONTINUITY
              </p>
              <p className="text-sm text-white/50">
                Append-only ledger. No gaps. No administrative overrides. The record is what happened.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE TIERS - WHAT YOU CAN BUY TODAY */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#c4a35a] text-sm font-light tracking-widest uppercase mb-4">
              AVAILABLE NOW
            </p>
            <h2 className="text-4xl lg:text-5xl font-light mb-6 leading-tight">
              Choose your infrastructure commitment.
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto">
              Every tier produces a fully valid evidentiary record, with every interaction logged to the VLT. The difference is your deployment scale, deployment architecture, and retention requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* CARD 1: COMMUNITY S */}
            <div className="border border-white/10 p-8 flex flex-col">
              <p className="text-[#e6ce7e] text-xs font-light tracking-wider uppercase mb-4">
                PASSIVE RECORD
              </p>
              <h3 className="text-2xl font-light mb-4">COMMUNITY S</h3>
              <p className="text-3xl font-light mb-6">$24,000 / year</p>
              <p className="text-xs text-white/40 mb-6">Billed annually.</p>
              <div className="flex-grow">
                <p className="text-sm text-white/60 mb-4">What you get:</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li>VLT substrate</li>
                  <li>1,095-day retention</li>
                  <li>Basic forensic export</li>
                  <li>Single AI system coverage</li>
                </ul>
                <p className="text-sm text-white/60 mt-6">Who it is for:</p>
                <p className="text-sm text-white/50 mt-2">
                  Organizations establishing their evidentiary baseline. Early-stage AI deployment. Pre-enforcement documentation posture.
                </p>
              </div>
              <a
                href="/pricing"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-xs tracking-wider uppercase"
              >
                START ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* CARD 2: COMMUNITY M */}
            <div className="border border-white/10 p-8 flex flex-col">
              <p className="text-[#e6ce7e] text-xs font-light tracking-wider uppercase mb-4">
                PASSIVE RECORD
              </p>
              <h3 className="text-2xl font-light mb-4">COMMUNITY M</h3>
              <p className="text-3xl font-light mb-6">$48,000 / year</p>
              <p className="text-xs text-white/40 mb-6">Billed annually.</p>
              <div className="flex-grow">
                <p className="text-sm text-white/60 mb-4">What you get:</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li>Everything in Community S</li>
                  <li>Multi-system coverage (up to 5 AI systems)</li>
                  <li>Enhanced artifact export</li>
                </ul>
              </div>
              <a
                href="/pricing"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-xs tracking-wider uppercase"
              >
                START ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* CARD 3: COMMUNITY L */}
            <div className="border border-white/10 p-8 flex flex-col">
              <p className="text-[#e6ce7e] text-xs font-light tracking-wider uppercase mb-4">
                PASSIVE RECORD
              </p>
              <h3 className="text-2xl font-light mb-4">COMMUNITY L</h3>
              <p className="text-3xl font-light mb-6">$72,000 / year</p>
              <p className="text-xs text-white/40 mb-6">Billed annually.</p>
              <div className="flex-grow">
                <p className="text-sm text-white/60 mb-4">What you get:</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li>Everything in Community M</li>
                  <li>Up to 15 AI systems</li>
                  <li>Priority forensic export</li>
                  <li>Legal-hold tooling</li>
                </ul>
              </div>
              <a
                href="/pricing"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-xs tracking-wider uppercase"
              >
                START ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* CARD 4: FORENSIC */}
            <div className="border border-white/10 p-8 flex flex-col">
              <p className="text-[#e6ce7e] text-xs font-light tracking-wider uppercase mb-4">
                PASSIVE RECORD+
              </p>
              <h3 className="text-2xl font-light mb-4">FORENSIC</h3>
              <p className="text-3xl font-light mb-6">$120,000 / year</p>
              <p className="text-xs text-white/40 mb-6">Billed annually.</p>
              <div className="flex-grow">
                <p className="text-sm text-white/60 mb-4">What you get:</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li>Full forensic artifact suite</li>
                  <li>Framework-mapped artifacts (TRAIGA, EU AI Act Art. 12/19/72, Colorado SB 24-205, California AB 2013)</li>
                  <li>Priority export</li>
                  <li>Legal-hold tooling</li>
                  <li>Unlimited system coverage</li>
                </ul>
                <p className="text-sm text-white/60 mt-6">Who it is for:</p>
                <p className="text-sm text-white/50 mt-2">
                  Multi-jurisdiction organizations. Legal teams requiring framework-specific artifact tagging. Regulatory audit preparation.
                </p>
              </div>
              <a
                href="/pricing"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-xs tracking-wider uppercase"
              >
                START ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ENFORCEMENT ADD-ON - COMING JULY 2026 */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#c4a35a] text-sm font-light tracking-widest uppercase mb-4">
              COMING SOON
            </p>
            <h2 className="text-4xl lg:text-5xl font-light mb-6 leading-tight">
              Active enforcement. Not just evidence.
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto">
              The Interceptor extends the RTFCT foundation into real-time policy enforcement. Where the passive tiers produce a log of what happened, the Interceptor acts at inference time - before the AI system responds. This is the difference between documentation and enforcement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* INTERCEPTOR CORE CARD */}
            <div className="border border-[#e6ce7e]/50 p-8 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <p className="text-[#e6ce7e] text-xs font-light tracking-wider uppercase">
                  ENFORCEMENT
                </p>
                <span className="px-2 py-1 text-[10px] tracking-wider uppercase border border-[#e6ce7e]/30 text-[#e6ce7e]">
                  COMING SOON
                </span>
              </div>
              <h3 className="text-2xl font-light mb-4">INTERCEPTOR CORE</h3>
              <p className="text-3xl font-light mb-2">$5,000 / month base</p>
              <p className="text-lg font-light mb-4">+ $800 / month per AI system</p>
              <p className="text-xs text-white/40 mb-6">
                Usage-based add-on. Requires a RTFCT passive tier and layers onto its VLT evidentiary record.
              </p>
              <div className="flex-grow">
                <p className="text-sm text-white/60 mb-4">Coverage:</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li>Colorado SB 24-205</li>
                  <li>Texas TRAIGA</li>
                  <li>California AB 2013</li>
                  <li>Subsequent US state frameworks as enacted</li>
                </ul>
                <p className="text-sm text-white/60 mt-6">What it does:</p>
                <ul className="space-y-2 text-sm text-white/50 mt-2">
                  <li>Real-time gateway evaluation at the AI system level</li>
                  <li>Logs every evaluation to the VLT — allowed or held — as a forensic artifact</li>
                  <li>Policy evaluation at inference time</li>
                </ul>
                <p className="text-sm text-white/60 mt-6">What it does not include:</p>
                <p className="text-sm text-white/50 mt-2">
                  RTFCT HIPAA, RTFCT LEGAL, and RTFCT FINANCE are separate sector modules.
                </p>
              </div>
              <a
                href="/interceptor"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-xs tracking-wider uppercase"
              >
                SUBSCRIBE TO INTERCEPTOR
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* INTERCEPTOR EU CARD */}
            <div className="border border-[#355663]/50 p-8 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <p className="text-[#c4a35a] text-xs font-light tracking-wider uppercase">
                  ENFORCEMENT - EU
                </p>
                <span className="px-2 py-1 text-[10px] tracking-wider uppercase border border-[#355663]/30 text-[#c4a35a]">
                  ENFORCEMENT-READY MAY 2027
                </span>
              </div>
              <h3 className="text-2xl font-light mb-4">INTERCEPTOR EU</h3>
              <p className="text-3xl font-light mb-2">€7,500 / month base</p>
              <p className="text-lg font-light mb-4">+ €1,200 / month per AI system</p>
              <p className="text-xs text-white/40 mb-6">
                36-month minimum. EU data residency included. 15% founding rate for first 10 EU customers.
              </p>
              <div className="flex-grow">
                <p className="text-sm text-white/60 mb-4">Coverage:</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li>EU AI Act Articles 6, 9, 10, 12, 13, 17, 61</li>
                  <li>GDPR Articles 22, 44-49</li>
                  <li>Schrems II - EU data residency as hard infrastructure constraint</li>
                </ul>
              </div>
              <a
                href="/vanguard"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#355663] text-[#c4a35a] hover:bg-[#355663]/10 transition-colors duration-300 text-xs tracking-wider uppercase"
              >
                JOIN THE EU EARLY ACCESS LIST
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FORTRESS AND SOVEREIGN TIERS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#c4a35a] text-sm font-light tracking-widest uppercase mb-4">
              DEDICATED INFRASTRUCTURE
            </p>
            <h2 className="text-4xl lg:text-5xl font-light mb-6 leading-tight">
              When shared architecture is not an option.
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto">
              For organizations where single-tenant deployment, custom jurisdiction configuration, and dedicated node architecture are requirements, not preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* FORTRESS CARD */}
            <div className="border border-white/10 p-8 flex flex-col">
              <h3 className="text-2xl font-light mb-4">FORTRESS</h3>
              <p className="text-3xl font-light mb-6">$180,000 / year</p>
              <div className="flex-grow">
                <p className="text-sm text-white/60 mb-4">What you get:</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li>Single-tenant nodes</li>
                  <li>Custom retention windows above the 1,095-day floor</li>
                  <li>SLA commitment</li>
                  <li>All Forensic tier capabilities</li>
                  <li>Dedicated support</li>
                </ul>
              </div>
              <a
                href="/pricing"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-xs tracking-wider uppercase"
              >
                START ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>

            {/* SOVEREIGN CARD */}
            <div className="border border-white/10 p-8 flex flex-col">
              <h3 className="text-2xl font-light mb-4">SOVEREIGN</h3>
              <p className="text-3xl font-light mb-6">$250,000 / year</p>
              <div className="flex-grow">
                <p className="text-sm text-white/60 mb-4">What you get:</p>
                <ul className="space-y-2 text-sm text-white/50">
                  <li>Everything in Fortress</li>
                  <li>Custom jurisdiction configuration</li>
                  <li>White-label program eligibility (add-on: $200,000 / year per sub-client instance)</li>
                  <li>Direct architecture team access</li>
                  <li>Vanguard Cohort eligibility</li>
                </ul>
                <p className="text-sm text-white/50 mt-6">
                  This is the top tier. No gatekeeping. No approval process. Pay and onboard.
                </p>
              </div>
              <a
                href="/pricing"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-xs tracking-wider uppercase"
              >
                START ONBOARDING
                <span className="opacity-50">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FULL COMPARISON TABLE */}
      <section className="py-20 px-8 lg:px-20" id="pricing-table">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light mb-6 leading-tight">
              Full tier comparison
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="pb-4 text-left text-xs font-light tracking-wider text-white/50">
                Annual pricing shown. Interceptor includes a $60k annual base plus $9.6k per connected AI system.
              </caption>
              <thead>
                <tr className="border-b border-[#e6ce7e]/20">
                  <th className="p-4 text-[#e6ce7e] text-xs font-light tracking-wider uppercase bg-[#0f1f2a]"></th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-light tracking-wider uppercase bg-[#0f1f2a]">COMMUNITY S</th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-light tracking-wider uppercase bg-[#0f1f2a]">COMMUNITY M</th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-light tracking-wider uppercase bg-[#0f1f2a]">COMMUNITY L</th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-light tracking-wider uppercase bg-[#0f1f2a]">FORENSIC</th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-light tracking-wider uppercase bg-[#0f1f2a]">INTERCEPTOR CORE</th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-light tracking-wider uppercase bg-[#0f1f2a]">FORTRESS</th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-light tracking-wider uppercase bg-[#0f1f2a]">SOVEREIGN</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/60 text-sm">Price</td>
                  <td className="p-4 text-white">$24k/yr</td>
                  <td className="p-4 text-white">$48k/yr</td>
                  <td className="p-4 text-white">$72k/yr</td>
                  <td className="p-4 text-white">$120k/yr</td>
                  <td className="p-4 text-white">$60k/yr + $9.6k/system/yr</td>
                  <td className="p-4 text-white">$180k/yr</td>
                  <td className="p-4 text-white">$250k/yr</td>
                </tr>
                <tr className="border-b border-white/5 bg-[#355663]/5">
                  <td className="p-4 text-white/60 text-sm">Availability</td>
                  <td className="p-4 text-white">Now</td>
                  <td className="p-4 text-white">Now</td>
                  <td className="p-4 text-white">Now</td>
                  <td className="p-4 text-white">Now</td>
                  <td className="p-4 text-white">Now</td>
                  <td className="p-4 text-white">Now</td>
                  <td className="p-4 text-white">Now</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/60 text-sm">VLT anchor (1,095 days)</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                </tr>
                <tr className="border-b border-white/5 bg-[#355663]/5">
                  <td className="p-4 text-white/60 text-sm">AI systems covered</td>
                  <td className="p-4 text-white">1</td>
                  <td className="p-4 text-white">Up to 5</td>
                  <td className="p-4 text-white">Up to 15</td>
                  <td className="p-4 text-white">Unlimited</td>
                  <td className="p-4 text-white">Per system</td>
                  <td className="p-4 text-white">Custom</td>
                  <td className="p-4 text-white">Custom</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/60 text-sm">Framework mapping</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/60 text-sm">EU data residency</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">Interceptor EU only</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                </tr>
                <tr className="border-b border-white/5 bg-[#355663]/5">
                  <td className="p-4 text-white/60 text-sm">Dedicated nodes</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/60 text-sm">White-label option</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">No</td>
                  <td className="p-4 text-white">Yes</td>
                </tr>
                <tr className="border-b border-white/5 bg-[#355663]/5">
                  <td className="p-4 text-white/60 text-sm">Court-ready export</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                  <td className="p-4 text-white">Yes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-center text-[10px] text-white/40 mt-12 max-w-4xl mx-auto">
            RTFCT infrastructure is designed to support coverage documentation. Whether specific artifacts satisfy regulatory requirements in a given jurisdiction is a legal determination. Consult qualified legal counsel for jurisdiction-specific guidance. Pricing subject to change. All tiers include full onboarding support.
          </p>
        </div>
      </section>

      {/* SECTION 7: VANGUARD */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#c4a35a] text-sm font-light tracking-widest uppercase mb-4">
            THE VANGUARD COHORT
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Seven seats. Founding status. Direct influence.
          </h2>
          <p className="text-lg text-white/60 mb-12 max-w-2xl mx-auto">
            The Vanguard Cohort is a closed, seven-seat consortium of General Counsels and CISOs who actively shape the Interceptor roadmap. Five seats remain. Vanguard members receive founding pricing locked permanently, direct access to the build team during development, named founding status in the substrate, and Sovereign infrastructure as part of their membership. This is not an early adopter program. It is a seat at the table during the construction of the enforcement layer.
          </p>

          <p className="text-[#e6ce7e] text-5xl font-light tracking-widest mb-12">
            5 OF 7 SEATS REMAINING
          </p>

          <a
            href="/vanguard"
            className="inline-block px-8 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e]/5 transition-colors duration-300 text-sm tracking-wider uppercase"
          >
            APPLY FOR VANGUARD
            <span className="ml-2 opacity-50">&rarr;</span>
          </a>

          <p className="text-[10px] text-white/40 mt-8">
            Note: Vanguard is the only thing on this page that requires an application. Everything else is direct purchase.
          </p>
        </div>
      </section>
    </>
  )
}
