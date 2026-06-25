"use client"
import WaveTimeline from '@/components/WaveTimeline'

export default function RoadmapPage() {
  return (
    <main className="bg-[#090909] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-6">
            ROADMAP
          </p>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Three Horizons. One Sovereign Architecture.
          </h1>
          <p className="text-xl lg:text-2xl text-[#aaaaaa] mb-12 max-w-3xl mx-auto">
            Every release milestone is mapped to regulatory enforcement dates, not internal velocity targets.
          </p>
        </div>
      </section>

      {/* SECTION 2: WAVE TIMELINE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            REGULATORY WAVES
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            The Compliance Storm Timeline.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            Four waves of regulatory enforcement between August 2026 and August 2028. Organizations that survive will have built their forensic record before Wave 1 arrives.
          </p>
          
          <div className="max-w-4xl mx-auto">
            <WaveTimeline />
          </div>
        </div>
      </section>

      {/* SECTION 3: PRODUCT ROADMAP */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            PRODUCT ROADMAP
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            Mapped to Enforcement Dates, Not Sprint Cycles.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            Our roadmap is not driven by feature velocity. It is driven by regulatory deadlines. Every milestone exists to ensure our customers are enforcement-ready before the regulator arrives.
          </p>
          
          <div className="space-y-12">
            {/* HORIZON: NOW */}
            <div className="border-t border-[#e6ce7e]">
              <div className="flex items-center gap-4 mb-8 pt-8">
                <span className="text-[#e6ce7e] text-6xl font-bold">NOW</span>
                <div>
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase">Q3 2026</p>
                  <p className="text-xl font-bold">Wave 1 Readiness</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {[
                  'VLT Foundation (1,095-day anchor)',
                  'Interceptor Core - US State AI laws (Colorado SB 26-189, California CCPA ADM)',
                  'Evidentiary Export (court-ready packages)',
                  'Community Substrate (multi-tenant infrastructure)',
                  'Vanguard Cohort (7 founding seats - 5 remaining)',
                  'GlobalFrame navigation system',
                  'SplitSlider homepage experience'
                ].map((item, i) => (
                  <div key={i} className="border border-[#e6ce7e] px-4 py-3">
                    <p className="text-[#e6ce7e] text-sm font-medium">{item}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 mb-8">
                <span className="w-3 h-3 rounded-full bg-[#e6ce7e] flex-shrink-0"/>
                <p className="text-sm text-[#aaaaaa]">All milestones for Wave 1 (August 2, 2026) are complete and in production.</p>
              </div>
            </div>

            {/* HORIZON: NEAR */}
            <div className="border-t border-[#7aaec0]">
              <div className="flex items-center gap-4 mb-8 pt-8">
                <span className="text-[#7aaec0] text-6xl font-bold">NEAR</span>
                <div>
                  <p className="text-[#7aaec0] text-sm font-medium tracking-wider uppercase">Q4 2026 - Q1 2027</p>
                  <p className="text-xl font-bold">Wave 2 Readiness + Vertical Expansion</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {[
                  'Interceptor HIPAA (healthcare vertical)',
                  'Interceptor Legal (law firm sub-vaults)',
                  'Interceptor Finance (SEC / FINRA compliance)',
                  'White-label partner program',
                  'Interceptor EU - Early Access',
                  'Sovereign Vault tier (dedicated infrastructure)',
                  'Enhanced VLT analytics dashboard',
                  'Custom policy ruleset editor'
                ].map((item, i) => (
                  <div key={i} className="border border-[#7aaec0] px-4 py-3">
                    <p className="text-[#7aaec0] text-sm font-medium">{item}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 mb-8">
                <span className="w-3 h-3 rounded-full bg-[#7aaec0] flex-shrink-0 animate-pulse"/>
                <p className="text-sm text-[#aaaaaa]">Development in progress. Target: Wave 2 enforcement readiness (January 1, 2027).</p>
              </div>
            </div>

            {/* HORIZON: FUTURE */}
            <div className="border-t border-[#355663]">
              <div className="flex items-center gap-4 mb-8 pt-8">
                <span className="text-[#355663] text-6xl font-bold">HORIZON</span>
                <div>
                  <p className="text-[#355663] text-sm font-medium tracking-wider uppercase">2027+</p>
                  <p className="text-xl font-bold">Global Expansion + Advanced Features</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {[
                  'Sovereign Vault tier - General Availability',
                  'Government vertical (FedRAMP path)',
                  'International jurisdictions (UK, Canada, Singapore)',
                  'AI agent chain-of-custody tracking',
                  'Open Evidentiary Standard (OES) - v1.0',
                  'Interceptor EU - Full EU AI Act coverage',
                  'Multi-cloud deployment options',
                  'On-premises Interceptor gateway',
                  'Advanced threat detection (adversarial AI)',
                  'Automated regulatory change impact analysis'
                ].map((item, i) => (
                  <div key={i} className="border border-[#355663] px-4 py-3">
                    <p className="text-[#355663] text-sm font-medium">{item}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 mb-8">
                <span className="w-3 h-3 rounded-full bg-[#355663] flex-shrink-0"/>
                <p className="text-sm text-[#aaaaaa]">Planned. Target: Wave 3 and Wave 4 enforcement readiness (2027-2028).</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: RELEASE PRINCIPLES */}
      <section className="py-20 px-8 lg:px-20 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            RELEASE PRINCIPLES
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            How We Build and Ship.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            These principles guide every decision about what we build and when we ship it.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '📅',
                title: 'DATE-DRIVEN, NOT FEATURE-DRIVEN',
                desc: 'Milestones are tied to regulatory enforcement dates, not internal targets. We ship when you need it, not when we want to.'
              },
              {
                icon: '🔒',
                title: 'STRUCTURAL FIRST',
                desc: 'Every feature must provide structural compliance, not just aspirational governance. If it cannot be enforced at inference time, we do not build it.'
              },
              {
                icon: '⚖️',
                title: 'COURT-READY BY DEFAULT',
                desc: 'Every artifact, every log, every record is generated with the assumption that it will be used in litigation. No exceptions.'
              },
              {
                icon: '🔄',
                title: 'BACKWARDS COMPATIBLE',
                desc: 'Existing customers automatically inherit new compliance coverage. No migration required. No disruption to your evidentiary chain.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6 text-center">
                <p className="text-3xl mb-4">{item.icon}</p>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-3">{item.title}</p>
                <p className="text-sm text-[#aaaaaa]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            STAY AHEAD OF THE STORM
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            The Roadmap Is Public. The Timeline Is Not Negotiable.
          </h2>
          <p className="text-[#aaaaaa] mb-12 max-w-2xl mx-auto">
            Wave 1 arrives August 2, 2026. The organizations that survive will have built their forensic record before then. The Interceptor is available now.
          </p>
          <div className="space-y-4">
            <a 
              href="[VANGUARD_INTAKE_URL]"
              className="inline-block px-10 py-4 bg-[#e6ce7e] text-[#090909] hover:bg-opacity-90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
            >
              BEGIN SOVEREIGN VAULT ONBOARDING →
            </a>
            <div>
              <a 
                href="/architecture"
                className="inline-block px-8 py-3 border border-[#355663] text-[#e6ce7e] hover:bg-[#355663] transition-colors duration-300 text-sm tracking-wider uppercase"
              >
                VIEW THE ARCHITECTURE →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}