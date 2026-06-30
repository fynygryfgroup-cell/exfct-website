"use client"

export default function ResourcesPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-body">
      {/* SECTION 1: HERO */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-6">
            RESOURCES
          </p>
          <h1 className="font-display text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            Knowledge for the Enforcement Era.
          </h1>
          <p className="font-body text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            Technical documentation, regulatory analysis, and architectural guidance for organizations building structural AI compliance.
          </p>
        </div>
      </section>

      {/* SECTION 2: DOCUMENTATION */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
            TECHNICAL DOCUMENTATION
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 leading-tight">
            Architecture and Implementation.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl">
            Deep technical resources for understanding how RTFCT Interceptor enforces compliance at the infrastructure level.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: 'ARCHITECTURE',
                title: 'Interceptor Technical Architecture',
                desc: 'How inference-time enforcement works at the infrastructure level. Gateway topology, signing flow, and vault integration.',
                type: 'WHITEPAPER'
              },
              {
                category: 'INTEGRATION',
                title: 'Deployment and Integration Guide',
                desc: 'Step-by-step technical guide for deploying Interceptor alongside existing AI systems. Zero-downtime integration patterns.',
                type: 'TECHNICAL GUIDE'
              },
              {
                category: 'CRYPTOGRAPHY',
                title: 'Evidentiary Chain Specification',
                desc: 'SHA3-256 signing methodology, chain of custody protocol, and cryptographic verification procedures for court-ready artifacts.',
                type: 'SPECIFICATION'
              },
              {
                category: 'API',
                title: 'Interceptor API Reference',
                desc: 'Complete API documentation for programmatic interaction with the Interceptor enforcement gateway and VLT storage layer.',
                type: 'API DOCS'
              },
              {
                category: 'SECURITY',
                title: 'Zero-Trust Security Model',
                desc: 'How RTFCT implements zero-trust architecture for AI compliance. Independent verification, no single point of failure.',
                type: 'WHITEPAPER'
              },
              {
                category: 'STORAGE',
                title: 'VLT Immutable Storage Design',
                desc: '1,095-day retention architecture. R2-backed immutable storage with cryptographic sealing and tamper detection.',
                type: 'TECHNICAL GUIDE'
              }
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6 flex flex-col">
                <p className="text-prague-slate font-meta text-xs tracking-wider uppercase mb-3">
                  {item.category}
                </p>
                <h3 className="font-display text-lg font-normal mb-3">{item.title}</h3>
                <p className="text-sm text-prague-bone/60 mb-6 flex-grow">{item.desc}</p>
                <div className="border-t border-prague-slate/20 pt-4">
                  <span className="font-meta text-xs text-prague-gold tracking-wider uppercase">
                    {item.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: REGULATORY INTELLIGENCE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            REGULATORY INTELLIGENCE
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            Navigating the Enforcement Landscape.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            Analysis and interpretation of AI regulations across jurisdictions. Updated as enforcement frameworks evolve.
          </p>

          <div className="space-y-6">
            {[
              {
                jurisdiction: 'EU AI ACT',
                title: 'Wave 1 Enforcement Timeline and Requirements',
                desc: 'Complete breakdown of August 2, 2026 enforcement requirements. Article-by-article analysis of technical measures required for high-risk AI systems.',
                date: '2026-Q2',
                status: 'CURRENT'
              },
              {
                jurisdiction: 'US STATE LAWS',
                title: 'Multi-State AI Compliance Matrix',
                desc: 'Comprehensive mapping of Colorado SB 26-189, California CCPA ADM, Texas TRAIGA, and emerging state AI laws. Structural compliance requirements by jurisdiction.',
                date: '2026-Q2',
                status: 'CURRENT'
              },
              {
                jurisdiction: 'SECTOR-SPECIFIC',
                title: 'HIPAA and AI: Structural Requirements',
                desc: 'How HIPAA Security Rule and Privacy Rule apply to AI systems processing protected health information. PHI detection and automated redaction requirements.',
                date: '2026-Q1',
                status: 'CURRENT'
              },
              {
                jurisdiction: 'FINANCIAL',
                title: 'SEC, FINRA, and DORA: AI Compliance for Financial Services',
                desc: 'Regulatory requirements for AI systems in financial services. Trade surveillance, market abuse detection, and regulatory reporting obligations.',
                date: '2026-Q1',
                status: 'CURRENT'
              },
              {
                jurisdiction: 'GLOBAL',
                title: 'International AI Regulation Tracker',
                desc: 'Living document tracking AI regulation developments across 40+ jurisdictions. Enforcement timelines, penalty structures, and structural compliance paths.',
                date: '2026-Q2',
                status: 'UPDATED QUARTERLY'
              }
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-meta text-xs text-prague-gold tracking-wider uppercase">
                        {item.jurisdiction}
                      </span>
                      <span className="font-meta text-[9px] text-prague-bone/40 tracking-wider uppercase border border-prague-slate/30 px-2 py-0.5">
                        {item.status}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-normal mb-2">{item.title}</h3>
                    <p className="text-sm text-prague-bone/60">{item.desc}</p>
                  </div>
                  <div className="md:text-right flex-shrink-0">
                    <p className="font-meta text-xs text-prague-bone/40 tracking-wider uppercase">
                      {item.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CASE STUDIES */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
            CASE STUDIES
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 leading-tight">
            Structural Compliance in Practice.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl">
            How organizations use RTFCT Interceptor to achieve structural compliance before enforcement begins.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                vertical: 'HEALTHCARE',
                title: 'Regional Health System: HIPAA-Compliant AI Deployment',
                outcome: 'Achieved structural HIPAA compliance for AI-assisted clinical documentation across 12 facilities. Zero PHI exposure incidents.',
                metrics: ['12 facilities covered', '1.2M inferences/month', '0 PHI exposures']
              },
              {
                vertical: 'LEGAL',
                title: 'AM Law 100 Firm: Client Confidentiality at Scale',
                outcome: 'Deployed inference-time enforcement for AI legal research tools. Complete client matter isolation with cryptographic proof.',
                metrics: ['4,200+ matters isolated', '98% faster compliance audit', 'Court-ready artifacts']
              },
              {
                vertical: 'FINANCIAL SERVICES',
                title: 'Regional Bank: SEC/FINRA Compliance for AI Advisory',
                outcome: 'Structural compliance for AI-powered investment advisory tools. Automated regulatory reporting and market abuse detection.',
                metrics: ['$2.4B AUM covered', 'Real-time MNPI protection', 'Automated 4511 compliance']
              },
              {
                vertical: 'ENTERPRISE',
                title: 'Fortune 500: Multi-State AI Law Compliance',
                outcome: 'Unified compliance infrastructure across 14 US states with active AI legislation. Automated disclosure and jurisdiction detection.',
                metrics: ['14 state jurisdictions', '50,000+ employees', 'Automated disclosures']
              }
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <p className="text-prague-gold font-meta text-xs tracking-wider uppercase mb-3">
                  {item.vertical}
                </p>
                <h3 className="font-display text-lg font-normal mb-3">{item.title}</h3>
                <p className="text-sm text-prague-bone/60 mb-6">{item.outcome}</p>
                <div className="border-t border-prague-slate/20 pt-4">
                  <div className="flex flex-wrap gap-3">
                    {item.metrics.map((metric, j) => (
                      <span key={j} className="font-meta text-[10px] text-prague-bone/50 tracking-wider uppercase border border-prague-slate/30 px-2 py-1">
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DEVELOPER RESOURCES */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
                DEVELOPER RESOURCES
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
                Build with Structural Compliance.
              </h2>
              <p className="text-prague-bone/60 mb-8">
                Technical resources for engineering teams integrating RTFCT Interceptor into existing AI infrastructure.
              </p>
            </div>
            <div className="space-y-6">
              {[
                {
                  title: 'SDK Documentation',
                  desc: 'Official SDKs for Python, Node.js, and Go. Type-safe interfaces for Interceptor gateway integration.',
                  label: 'SDK'
                },
                {
                  title: 'Webhook Configuration',
                  desc: 'Configure real-time event notifications for policy violations, blocking decisions, and compliance alerts.',
                  label: 'WEBHOOKS'
                },
                {
                  title: 'Terraform Provider',
                  desc: 'Infrastructure-as-code provider for declarative Interceptor deployment and policy management.',
                  label: 'IAC'
                },
                {
                  title: 'Policy Authoring Guide',
                  desc: 'Write custom enforcement policies using the RTFCT Policy Language. Test against production traffic in shadow mode.',
                  label: 'POLICIES'
                }
              ].map((item, i) => (
                <div key={i} className="border border-prague-slate/40 p-4">
                  <div className="flex items-start gap-4">
                    <span className="font-meta text-xs text-prague-gold tracking-wider uppercase flex-shrink-0 border border-prague-gold/30 px-2 py-1">
                      {item.label}
                    </span>
                    <div>
                      <p className="font-body text-sm font-medium mb-1">{item.title}</p>
                      <p className="text-sm text-prague-bone/60">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
            GET STARTED
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            Ready to Build Structural Compliance?
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Access full documentation and begin your Architecture Review. Sovereign Vault onboarding includes dedicated technical support for integration.
          </p>
          <a
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block px-10 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-body text-sm tracking-wider uppercase font-medium"
          >
            BEGIN ONBOARDING →
          </a>
        </div>
      </section>
    </main>
  )
}
