"use client"

export default function CompliancePage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-body">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-6">
            COMPLIANCE
          </p>
          <h1 className="font-display text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            Structural Compliance. Not Aspirational Governance.
          </h1>
          <p className="font-body text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            RTFCT does not help you write compliance policies. RTFCT enforces them at the infrastructure level.
          </p>
        </div>
      </section>

      {/* SECTION 2: THE PROBLEM */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
                THE PROBLEM
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
                Policy Documents Don't Stop Regulators.
              </h2>
              <p className="text-prague-bone/60 mb-8">
                Most organizations approach AI compliance the same way they approached data privacy: with policy documents, employee training, and periodic audits. This approach does not work for AI.
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                  AI IS DIFFERENT
                </p>
                <p className="text-prague-bone/60">
                  AI systems make decisions autonomously, at scale, and in real-time. A policy document cannot enforce compliance at the moment of inference.
                </p>
              </div>
              <div>
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                  REGULATORS KNOW THIS
                </p>
                <p className="text-prague-bone/60">
                  The EU AI Act, US ADMT laws, and other regulations explicitly require technical measures, not just organizational measures. Policy documents alone are insufficient.
                </p>
              </div>
              <div>
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                  THE WINDOW IS CLOSING
                </p>
                <p className="text-prague-bone/60">
                  Wave 1 enforcement begins August 2, 2026. Organizations without structural compliance will face immediate regulatory exposure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: STRUCTURAL VS ASPIRATIONAL */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            TWO APPROACHES TO COMPLIANCE
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            Aspirational vs. Structural
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            Most AI compliance tools are aspirational. RTFCT is structural. Here is the difference.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-red-500/30 p-8 bg-prague-obsidian">
              <p className="text-red-400 text-sm font-medium tracking-wider uppercase mb-6 text-center">
                ASPIRATIONAL COMPLIANCE
              </p>
              <ul className="space-y-4">
                {[
                  'Policy documents that employees may or may not follow',
                  'Manual review processes that cannot scale',
                  'Periodic audits that happen after the fact',
                  'Dashboard exports that may not be court-admissible',
                  'Trust-based governance that depends on human behavior',
                  'Reactive approach: fix problems after they occur'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-red-400 mt-1 flex-shrink-0">×</span>
                    <span className="text-prague-bone/60">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-4 border-t border-red-500/20">
                <p className="text-red-400 text-sm font-medium tracking-wider uppercase mb-2">
                  RESULT
                </p>
                <p className="text-prague-bone/60">
                  Regulatory exposure when (not if) human processes fail. No forensic record of good-faith compliance.
                </p>
              </div>
            </div>
            <div className="border border-prague-gold p-8 bg-prague-obsidian">
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-6 text-center">
                STRUCTURAL COMPLIANCE
              </p>
              <ul className="space-y-4">
                {[
                  'Infrastructure-level enforcement that cannot be bypassed',
                  'Automated policy evaluation at inference time',
                  'Real-time blocking of non-compliant interactions',
                  'Cryptographically sealed, court-ready evidentiary chain',
                  'Zero-trust architecture that does not depend on human behavior',
                  'Proactive approach: prevent problems before they occur'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-prague-gold mt-1 flex-shrink-0">✓</span>
                    <span className="text-prague-bone/60">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-4 border-t border-prague-gold/20">
                <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                  RESULT
                </p>
                <p className="text-prague-bone/60">
                  Structural compliance before enforcement begins. Complete forensic record proving good-faith compliance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: REGULATORY COVERAGE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            REGULATORY COVERAGE
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            Structurally Covered, Not Aspirationally Addressed.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            RTFCT Interceptor provides structural compliance for the most stringent AI regulations. We do not aspirationally address requirements through policy documents. We structurally meet them through architecture.
          </p>
          
          <div className="space-y-8">
            {[
              {
                jurisdiction: 'EU AI ACT',
                articles: [
                  { num: 'Article 12', desc: 'Logging obligations for high-risk AI systems - AUTOMATED: Every inference logged with SHA3-256 signature' },
                  { num: 'Article 19', desc: 'Record-keeping obligations - AUTOMATED: 1,095-day immutable storage with cryptographic verification' },
                  { num: 'Article 72', desc: 'Post-market monitoring - AUTOMATED: Continuous evidentiary chain with real-time alerts' }
                ],
                coverage: 'FULL STRUCTURAL COVERAGE'
              },
              {
                jurisdiction: 'US ADMT LAWS',
                articles: [
                  { num: 'Colorado SB 26-189', desc: 'AI transparency and disclosure - AUTOMATED: Art. 50-equivalent disclosure at system layer' },
                  { num: 'California CCPA ADM', desc: 'Automated decision-making regulations - AUTOMATED: Policy enforcement at inference time' },
                  { num: 'Texas TRAIGA', desc: 'AI governance requirements - AUTOMATED: Active blocking and artifact generation' }
                ],
                coverage: 'FULL STRUCTURAL COVERAGE'
              },
              {
                jurisdiction: 'SECTOR-SPECIFIC',
                articles: [
                  { num: 'HIPAA', desc: 'Healthcare privacy and security - STRUCTURAL: PHI detection, redaction, and access logging' },
                  { num: 'SEC/FINRA', desc: 'Financial services compliance - STRUCTURAL: Market abuse detection and regulatory reporting' },
                  { num: 'FedRAMP', desc: 'Government security requirements - PATH: FedRAMP-ready infrastructure in development' }
                ],
                coverage: 'STRUCTURAL COVERAGE VIA VERTICALS'
              }
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <p className="text-prague-gold text-xl font-bold mb-4">{item.jurisdiction}</p>
                <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
                  KEY REQUIREMENTS
                </p>
                <div className="space-y-3 mb-6">
                  {item.articles.map((article, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <span className="text-prague-gold text-sm font-medium flex-shrink-0">{article.num}</span>
                      <p className="text-sm text-prague-bone/60">{article.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-prague-slate/30 pt-4">
                  <p className="text-prague-gold font-meta text-sm tracking-wider uppercase">{item.coverage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: EVIDENTIARY CHAIN */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            THE EVIDENTIARY CHAIN
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            What Regulators Actually Want to See.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            When regulators come calling, they do not want to see your policy documents. They want to see your evidentiary chain. Here is what RTFCT provides.
          </p>
          
          <div className="space-y-8">
            {[
              {
                num: '01',
                title: 'CRYPTOGRAPHIC IMMUTABILITY',
                desc: 'Every AI interaction is cryptographically signed with SHA3-256 at the moment it occurs. Once signed, it cannot be altered without detection. This provides mathematical proof of data integrity.',
                artifact: 'Signed interaction record'
              },
              {
                num: '02',
                title: 'CHAIN OF CUSTODY',
                desc: 'Every artifact includes a complete chain of custody from the moment the inference request was received to the moment the response was delivered. This chain is independently verifiable.',
                artifact: 'Chain of custody document'
              },
              {
                num: '03',
                title: 'POLICY ENFORCEMENT RECORD',
                desc: 'For every interaction, we record which policies were evaluated, which passed, and which (if any) failed. This provides proof that compliance was checked at inference time.',
                artifact: 'Policy evaluation log'
              },
              {
                num: '04',
                title: 'BLOCKING DECISIONS',
                desc: 'When a policy violation is detected, the interaction is blocked before it reaches the AI system. The blocking decision, including the specific policy violated, is recorded as part of the evidentiary chain.',
                artifact: 'Blocking decision record'
              },
              {
                num: '05',
                title: 'DISCLOSURE APPENDING',
                desc: 'Required disclosures (per EU AI Act Article 50 and similar regulations) are automatically appended to AI responses. The disclosure text and its application are recorded.',
                artifact: 'Disclosure append log'
              },
              {
                num: '06',
                title: '1,095-DAY RETENTION',
                desc: 'All evidentiary artifacts are retained for 1,095 days (3 years) from the date of the interaction. This exceeds the EU AI Act maximum requirement for Annex I systems by 12 months.',
                artifact: 'Immutable storage record'
              }
            ].map((item, i) => (
              <div key={i} className="border border-prague-slate/40 p-6">
                <div className="flex items-start gap-6">
                  <span className="text-prague-gold text-2xl font-bold flex-shrink-0">{item.num}</span>
                  <div className="flex-1">
                    <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">{item.title}</p>
                    <p className="text-prague-bone/60 mb-2">{item.desc}</p>
                    <p className="font-meta text-xs text-prague-bone/40">Evidentiary artifact: {item.artifact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
            STRUCTURAL COMPLIANCE
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            Stop Writing Policy Documents. Start Enforcing Them.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            The era of aspirational governance is over. The era of structural compliance has begun. RTFCT Interceptor provides the infrastructure-level enforcement that regulators require and your organization needs.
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