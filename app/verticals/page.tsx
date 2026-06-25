"use client"

export default function VerticalsPage() {
  return (
    <main className="bg-[#090909] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-6">
            VERTICALS
          </p>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Built for Industries Where Failure Has Consequences.
          </h1>
          <p className="text-xl lg:text-2xl text-[#aaaaaa] mb-12 max-w-3xl mx-auto">
            Each vertical carries specific evidentiary and compliance requirements. RTFCT meets them structurally.
          </p>
        </div>
      </section>

      {/* SECTION 2: VERTICALS OVERVIEW */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                WHY VERTICALS MATTER
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                One-Size-Fits-None Does Not Work for Compliance.
              </h2>
              <p className="text-[#aaaaaa] mb-8">
                A healthcare organization&apos;s HIPAA obligations are fundamentally different from a financial institution&apos;s SEC/FINRA requirements. A generic AI compliance tool cannot structurally meet both.
              </p>
              <p className="text-[#aaaaaa]">
                RTFCT Interceptor verticals are purpose-built enforcement layers that understand the specific regulatory language, risk profiles, and evidentiary requirements of each industry.
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  STRUCTURAL COMPLIANCE
                </p>
                <p className="text-[#aaaaaa]">
                  Not aspirational policy documents. The architecture itself enforces the specific requirements of each jurisdiction and regulation.
                </p>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  INDUSTRY-SPECIFIC RULESETS
                </p>
                <p className="text-[#aaaaaa]">
                  Pre-mapped policy matrices for each vertical&apos;s regulatory obligations. Updated automatically as regulations evolve.
                </p>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  EVIDENTIARY STANDARDS
                </p>
                <p className="text-[#aaaaaa]">
                  Court-ready artifact generation that meets each industry&apos;s specific standards for audit trails and forensic evidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2.5: INTERCEPTOR CORE - HERO CARD */}
      <section className="py-12 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="border border-[#e6ce7e] p-8 mb-16" style={{ background: 'rgba(230, 206, 126, 0.03)' }}>
            <div className="max-w-4xl mx-auto">
              <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-4">
                INTERCEPTOR CORE
              </p>
              <p className="text-2xl lg:text-3xl font-light leading-relaxed mb-8">
                The inference-time enforcement gateway. Sits between your applications and AI systems. Every request signed, every response logged, every violation blocked and vaulted. Real-time. Sovereign.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-white/60 text-sm">
                    <strong className="text-white">$5,000 / month base + $800 / month per AI system</strong>
                  </p>
                  <p className="text-white/40 text-sm">Minimum: 12-month commitment</p>
                </div>
                <a
                  href="[VANGUARD_INTAKE_URL]"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#e6ce7e] text-[#090909] hover:bg-[#e6ce7e]/90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
                >
                  BEGIN ONBOARDING
                  <span className="opacity-50">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VERTICALS GRID */}
      <section className="py-12 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            AVAILABLE VERTICALS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            Choose Your Industry.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            Each Interceptor vertical includes the base Interceptor Core or EU enforcement, plus industry-specific policy rulesets and evidentiary standards.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: 'HEALTHCARE',
                tagline: 'HIPAA Compliance at Inference Time',
                regs: ['HIPAA Security Rule', 'HIPAA Privacy Rule', 'Colorado SB 26-189', 'HIPAA Breach Notification Rule'],
                risk: '$1.9M average fine per violation',
                features: [
                  'PHI detection and automatic redaction in AI responses',
                  'Patient identifier scrubbing from training data',
                  'HIPAA-compliant access logging and audit trails',
                  'Business Associate Agreement (BAA) ready',
                  'Automated breach notification workflow'
                ],
                price: null,
                status: 'COMING SOON'
              },
              {
                name: 'LEGAL',
                tagline: 'ABA Rules and Client Confidentiality',
                regs: ['ABA Model Rules of Professional Conduct', 'Texas TRAIGA', 'California Ethical Rules', 'State Bar regulations'],
                risk: 'Disbarment, malpractice exposure',
                features: [
                  'Client matter isolation with sub-vault architecture',
                  'Attorney-client privilege preservation',
                  'Conflict of interest detection',
                  'Legal hold automation',
                  'Court-ready evidentiary packages'
                ],
                price: null,
                status: 'COMING SOON'
              },
              {
                name: 'FINANCE',
                tagline: 'SEC, FINRA, and DORA Enforcement',
                regs: ['SEC Investment Advisers Act', 'FINRA Rule 4511', 'DORA (EU)', 'Dodd-Frank', 'MiFID II'],
                risk: '$2.4M average fine per violation',
                features: [
                  'Market abuse detection in AI-generated content',
                  'Insider information handling protocols',
                  'Trade surveillance integration',
                  'Regulatory reporting automation',
                  'Material non-public information (MNPI) protection'
                ],
                price: null,
                status: 'COMING SOON'
              },
              {
                name: 'GOVERNMENT',
                tagline: 'FedRAMP Path and Public Sector Compliance',
                regs: ['FedRAMP Moderate/High', 'EO 14110', 'FISMA', 'NIST SP 800-53', 'State AI laws'],
                risk: 'Contract loss, debarment',
                features: [
                  'FedRAMP-ready infrastructure (path in progress)',
                  'Government data classification handling',
                  'FOIA request automation',
                  'Controlled Unclassified Information (CUI) protection',
                  'Audit-ready compliance documentation'
                ],
                price: '$5,000 / month base + $1,000 / AI system',
                status: 'FEDRAMP PATH - Q1 2027'
              },
              {
                name: 'ENTERPRISE',
                tagline: 'Multi-State AI Law Compliance',
                regs: ['Colorado SB 26-189', 'California CCPA ADM', 'Texas TRAIGA', 'Connecticut SB 1103', 'New York AI laws'],
                risk: 'Discovery liability, class action exposure',
                features: [
                  'Automatic jurisdiction detection based on user location',
                  'State-specific disclosure requirement enforcement',
                  'Multi-jurisdictional policy mapping',
                  'Automated compliance reporting by state',
                  'Regulatory change impact assessment'
                ],
                price: 'Included in Interceptor Core',
                status: 'AVAILABLE NOW'
              },
              {
                name: 'EDUCATION',
                tagline: 'FERPA and State AI Act Compliance',
                regs: ['FERPA', 'State AI Acts', 'COPPA', 'Institutional accreditation requirements'],
                risk: 'Accreditation loss, funding loss',
                features: [
                  'Student data protection and privacy',
                  'Educational record handling protocols',
                  'Minor data special handling',
                  'Research data compliance',
                  'Accreditation-ready audit trails'
                ],
                price: '$2,500 / month base + $500 / AI system',
                status: 'COMING 2027'
              }
            ].map((v, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <div className="mb-6">
                  <p className="font-['Montserrat',sans-serif] text-xl font-bold tracking-wider uppercase" style={{ color: '#e6ce7e' }}>
                    {v.name}
                  </p>
                  <p className="text-sm text-white/60 mt-1">{v.tagline}</p>
                  <span className="inline-block mt-2 px-2 py-1 text-[9px] font-medium tracking-wider uppercase border border-[#e6ce7e] text-[#e6ce7e]">
                    {v.status}
                  </span>
                </div>
                <div className="mb-6">
                  <p className="text-[#355663] text-xs font-medium tracking-wider uppercase mb-2">
                    PRIMARY REGULATIONS
                  </p>
                  <ul className="space-y-1">
                    {v.regs.map((reg, j) => (
                      <li key={j} className="text-sm text-white/40 list-disc list-inside ml-4">{reg}</li>
                    ))}
                  </ul>
                </div>
                <div className="mb-6">
                  <p className="text-[#355663] text-xs font-medium tracking-wider uppercase mb-2">
                    KEY FEATURES
                  </p>
                  <ul className="space-y-2">
                    {v.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-[#aaaaaa]">
                        <span className="text-[#e6ce7e] mt-1 flex-shrink-0">●</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-[#355663] pt-4">
                  {v.price ? (
                    <>
                      <p className="text-[#e6ce7e] font-bold text-sm">{v.price}</p>
                      <p className="text-xs text-red-400/60 mt-1">{v.risk}</p>
                    </>
                  ) : (
                    <>
                      <p className="text-[#e6ce7e] font-bold text-sm">COMING SOON</p>
                      <p className="text-xs text-white/40 mt-1">Pricing available upon architecture review.</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CUSTOM VERTICALS */}
      <section className="py-20 px-8 lg:px-20 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                CUSTOM VERTICALS
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Do not See Your Industry? We Can Build It.
              </h2>
              <p className="text-[#aaaaaa] mb-8">
                RTFCT Interceptor architecture is designed to be extended. If your industry has specific compliance requirements that are not covered by our standard verticals, we can build a custom Interceptor vertical for you.
              </p>
            </div>
            <div>
              <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-4">
                THE PROCESS
              </p>
              <div className="space-y-6">
                {[
                  {
                    num: '01',
                    title: 'REQUIREMENTS DISCOVERY',
                    desc: "We conduct a deep dive into your industry's specific regulatory obligations and evidentiary standards."
                  },
                  {
                    num: '02',
                    title: 'POLICY MAPPING',
                    desc: 'We map your requirements to the Interceptor enforcement architecture, identifying any gaps.'
                  },
                  {
                    num: '03',
                    title: 'RULESET DEVELOPMENT',
                    desc: "We develop custom policy rulesets that structurally enforce your industry's specific requirements."
                  },
                  {
                    num: '04',
                    title: 'TESTING & VALIDATION',
                    desc: 'We test the custom vertical against your actual AI systems and regulatory scenarios.'
                  },
                  {
                    num: '05',
                    title: 'DEPLOYMENT & MONITORING',
                    desc: 'We deploy the custom vertical and provide ongoing monitoring and updates as regulations evolve.'
                  }
                ].map((item, i) => (
                  <div key={i} className="border border-[#355663] p-4">
                    <div className="flex items-start gap-4">
                      <span className="text-[#e6ce7e] text-xl font-bold flex-shrink-0">{item.num}</span>
                      <div>
                        <p className="text-[#e6ce7e] text-xs font-medium tracking-wider uppercase mb-1">{item.title}</p>
                        <p className="text-sm text-[#aaaaaa]">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 border border-[#e6ce7e]">
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  TYPICAL TIMELINE
                </p>
                <p className="text-2xl font-bold mb-2">4-6 Weeks</p>
                <p className="text-sm text-[#aaaaaa]">From requirements discovery to production deployment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            FIND YOUR VERTICAL
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Your Industry. Your Compliance Requirements. Structurally Covered.
          </h2>
          <p className="text-[#aaaaaa] mb-12 max-w-2xl mx-auto">
            Whether you choose a standard vertical or need a custom solution, RTFCT Interceptor provides structural compliance for industries where failure has consequences.
          </p>
          <a 
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block px-10 py-4 bg-[#e6ce7e] text-[#090909] hover:bg-opacity-90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
          >
            BEGIN SOVEREIGN VAULT ONBOARDING &rarr;
          </a>
        </div>
      </section>
    </main>
  )
}
