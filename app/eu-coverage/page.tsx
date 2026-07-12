"use client"

export default function EuCoveragePage() {
  return (
    <main className="bg-[#0f1f2a] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-6">
            EU COVERAGE
          </p>
          <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
            EU AI Act enforcement. Structurally covered.
          </h1>
          <p className="text-xl lg:text-2xl text-[#f5f0e8]/60 mb-12 max-w-3xl mx-auto">
            Articles 12, 19, and 72. Annex I and Annex III. Full coverage at the infrastructure level.
          </p>
        </div>
      </section>

      {/* SECTION 2: EU AI ACT OVERVIEW */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4">
                THE EU AI ACT
              </p>
              <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
                The world's first comprehensive AI regulation.
              </h2>
              <p className="text-[#f5f0e8]/60 mb-8">
                The EU AI Act is the first comprehensive legal framework for AI. It applies to all AI systems used in the EU, regardless of where the operator is based. Non-compliance can result in fines of up to 35M EUR or 7% of global revenue.
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-2">
                  KEY DATES
                </p>
                <div className="space-y-2">
                  {[
                    { date: 'AUGUST 2, 2026', desc: 'Article 50 transparency enforcement begins' },
                    { date: 'DECEMBER 2, 2027', desc: 'Annex III high-risk enforcement begins' },
                    { date: 'AUGUST 2, 2028', desc: 'Annex I safety-critical enforcement begins' }
                  ].map((item, i) => (
                    <div key={i} className="border border-[#355663] p-3">
                      <p className="text-[#e6ce7e] font-light">{item.date}</p>
                      <p className="text-sm text-[#f5f0e8]/60">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-2">
                  SCOPE
                </p>
                <p className="text-[#f5f0e8]/60">
                  Applies to all AI systems used in the EU, including systems developed outside the EU but used by EU residents.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: RTFCT EU COVERAGE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4 text-center">
            RTFCT EU COVERAGE
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            How RTFCT Interceptor EU meets the requirements.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-16 max-w-3xl mx-auto text-center">
            RTFCT Interceptor EU extends the base Interceptor Core to provide full coverage for EU AI Act obligations. Every requirement is structurally met through infrastructure, not policy documents.
          </p>
          
          <div className="space-y-8">
            {[
              {
                article: 'ARTICLE 12',
                title: 'LOGGING OBLIGATIONS',
                requirement: 'High-risk AI systems must maintain comprehensive logs of their operation and decisions.',
                rtfctSolution: 'VLT automatically logs every inference request and response with SHA3-256 cryptographic signatures. Logs are immutable and tamper-proof.',
                coverage: 'FULL STRUCTURAL COVERAGE'
              },
              {
                article: 'ARTICLE 19',
                title: 'RECORD-KEEPING OBLIGATIONS',
                requirement: 'Operators must retain logs and records for the duration specified in the regulation (minimum 6 months, up to 10 years for certain systems).',
                rtfctSolution: 'VLT provides 1,095-day (3-year) immutable storage for all artifacts, exceeding the EU AI Act maximum requirement for Annex I systems by 12 months.',
                coverage: 'FULL STRUCTURAL COVERAGE (EXCEEDS REQUIREMENTS)'
              },
              {
                article: 'ARTICLE 72',
                title: 'POST-MARKET MONITORING',
                requirement: 'Operators must continuously monitor AI system performance and coverage after deployment.',
                rtfctSolution: 'Interceptor EU (coming soon) evaluates coverage at inference time with real-time alerts. Every interaction is logged to the VLT with a cryptographic signature, whether it is allowed or held for review.',
                coverage: 'FULL STRUCTURAL COVERAGE'
              },
              {
                article: 'ANNEX I',
                title: 'SAFETY-CRITICAL AI SYSTEMS',
                requirement: 'Safety-embedded AI systems (medical devices, transportation, etc.) face the most stringent coverage requirements.',
                rtfctSolution: 'Interceptor EU provides enhanced enforcement for Annex I systems, including additional policy checks, stricter access controls, and priority incident response.',
                coverage: 'FULL STRUCTURAL COVERAGE (ENHANCED)'
              },
              {
                article: 'ANNEX III',
                title: 'HIGH-RISK AI SYSTEMS',
                requirement: 'High-risk AI systems in education, employment, essential services, etc. face stringent operator obligations.',
                rtfctSolution: 'Interceptor EU provides full enforcement for all Annex III categories, including automated logging, record-keeping, and post-market monitoring.',
                coverage: 'FULL STRUCTURAL COVERAGE'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <p className="text-[#e6ce7e] text-2xl font-light">{item.article}</p>
                    <p className="text-sm text-[#a0906a]">{item.title}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-2">
                      REQUIREMENT
                    </p>
                    <p className="text-[#f5f0e8]/60 mb-4">{item.requirement}</p>
                    <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-2">
                      RTFCT SOLUTION
                    </p>
                    <p className="text-[#f5f0e8]/60 mb-4">{item.rtfctSolution}</p>
                    <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-1">
                      COVERAGE
                    </p>
                    <p className="text-[#e6ce7e] text-sm font-light">{item.coverage}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ADDITIONAL FEATURES */}
      <section className="py-20 px-8 lg:px-20 bg-[#0f1f2a]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4 text-center">
            ADDITIONAL FEATURES
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            EU-specific capabilities.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-16 max-w-3xl mx-auto text-center">
            Beyond the core EU AI Act coverage, Interceptor EU includes additional features for European organizations.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'EU DATA RESIDENCY',
                desc: 'R2 storage with EU data residency options. All artifacts can be stored exclusively in EU data centers.',
                icon: '🌍'
              },
              {
                title: 'GDPR COMPATIBILITY',
                desc: 'Full compatibility with GDPR requirements for data processing, retention, and subject rights.',
                icon: '🔒'
              },
              {
                title: 'MULTI-LINGUAL DISCLOSURES',
                desc: 'Automatic disclosure generation in all official EU languages for Article 50 coverage.',
                icon: '🗣️'
              },
              {
                title: 'EU-SPECIFIC POLICY TEMPLATES',
                desc: 'Pre-configured policy templates for EU AI Act coverage, including Annex I and Annex III categories.',
                icon: '📋'
              },
              {
                title: 'REGULATORY REPORTING',
                desc: 'Automated generation of regulatory reports in formats required by EU authorities.',
                icon: '📊'
              },
              {
                title: 'CROSS-BORDER COVERAGE',
                desc: 'Automatic handling of cross-border AI system deployments within the EU.',
                icon: '✈️'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6 text-center">
                <p className="text-3xl mb-4">{item.icon}</p>
                <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-2">{item.title}</p>
                <p className="text-sm text-[#f5f0e8]/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: PRICING */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4 text-center">
            PRICING
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Interceptor EU investment.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-16 max-w-2xl mx-auto text-center">
            Interceptor EU is available as an add-on to any passive RTFCT tier. Pricing is transparent and predictable.
          </p>
          
          <div className="max-w-2xl mx-auto">
            <div className="border border-[#e6ce7e] p-8 text-center">
              <p className="text-[#e6ce7e] text-sm font-light tracking-wider uppercase mb-4">
                INTERCEPTOR EU
              </p>
              <p className="text-5xl font-light mb-4">€7,500</p>
              <p className="text-lg text-[#f5f0e8]/60 mb-2">/ month base</p>
              <p className="text-sm text-[#a0906a] mb-6">+ €1,200 / month per AI system</p>
              <p className="text-xs text-[#a0906a] mb-8">36-month minimum commitment. EU data residency included.</p>
              <a 
                href="/vanguard"
                className="inline-block border border-[#e6ce7e] bg-transparent px-8 py-3 text-sm font-light uppercase tracking-[0.15em] text-[#e6ce7e] transition-colors duration-300 hover:bg-[#e6ce7e]/5"
              >
                BEGIN ONBOARDING →
              </a>
            </div>
          </div>
          
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4 mt-16 text-center">
            WHAT IS INCLUDED
          </p>
          <div className="space-y-4">
            {[
              'Full EU AI Act coverage (Articles 12, 19, 72, Annex I, Annex III)',
              'EU data residency with R2 storage',
              'GDPR compatibility',
              'Multi-lingual disclosure generation',
              'EU-specific policy templates',
              'Regulatory reporting automation',
              'Cross-border coverage handling',
              'Priority EU regulatory update notifications'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-[#e6ce7e] flex-shrink-0">✓</span>
                <p className="text-[#f5f0e8]/60">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#c4a35a] text-sm font-light tracking-wider uppercase mb-4">
            EU COVERAGE
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            The EU AI Act is coming. Be ready.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-12 max-w-2xl mx-auto">
            Wave 1 enforcement begins August 2, 2026. Wave 3 begins December 2, 2027. Organizations without structural EU AI Act coverage will face immediate regulatory exposure. Interceptor EU provides the infrastructure-level enforcement you need.
          </p>
          <a 
            href="/vanguard"
            className="inline-block border border-[#e6ce7e] bg-transparent px-10 py-4 text-sm font-light uppercase tracking-[0.15em] text-[#e6ce7e] transition-colors duration-300 hover:bg-[#e6ce7e]/5"
          >
            BEGIN ONBOARDING →
          </a>
        </div>
      </section>
    </main>
  )
}