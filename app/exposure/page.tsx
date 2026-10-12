"use client"
import OmnibusSource, { isOmnibusDate } from '@/components/OmnibusSource';

export default function ExposurePage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-6">
            EXPOSURE
          </p>
          <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
            Map your regulatory exposure.
          </h1>
          <p className="text-xl lg:text-2xl text-[#FFFFFF]/60 mb-12 max-w-3xl mx-auto">
            Understand which AI regulations apply to your organization and when they take effect.
          </p>
        </div>
      </section>

      {/* SECTION 2: EXPOSURE ASSESSMENT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-4 text-center">
            EXPOSURE ASSESSMENT
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Which regulations apply to you?
          </h2>
          <p className="text-[#FFFFFF]/60 mb-16 max-w-3xl mx-auto text-center">
            AI coverage is not one-size-fits-all. Your exposure depends on your jurisdiction, industry, AI use cases, and system classifications. Use this assessment to understand your specific obligations.
          </p>

          <div className="space-y-8">
            {[
              {
                category: 'JURISDICTION',
                desc: 'Where your organization operates and where your users are located determines which AI laws apply.',
                questions: [
                  'Do you operate in the European Union?',
                  'Do you have users or customers in the EU?',
                  'Do you operate in any US state with AI laws?',
                  'Do you have users or customers in any US state with AI laws?'
                ],
                implications: [
                  'EU AI Act applies to all AI system operators in the EU',
                  'EU AI Act applies to AI systems used by EU residents, regardless of operator location',
                  'State AI laws apply to organizations operating in those states',
                  'State AI laws may apply based on user location, not just operator location'
                ]
              },
              {
                category: 'INDUSTRY',
                desc: 'Certain industries have additional AI coverage requirements beyond general regulations.',
                questions: [
                  'Are you in healthcare?',
                  'Are you in legal services?',
                  'Are you in financial services?',
                  'Are you a government contractor?'
                ],
                implications: [
                  'HIPAA and other healthcare regulations add additional AI coverage requirements',
                  'ABA Rules and legal ethics requirements add additional AI coverage requirements',
                  'SEC, FINRA, DORA, and other financial regulations add additional AI coverage requirements',
                  'FedRAMP, EO 14409, and other government requirements add additional AI coverage requirements'
                ]
              },
              {
                category: 'AI USE CASES',
                desc: 'Certain AI use cases are classified as high-risk and face stricter coverage requirements.',
                questions: [
                  'Do you use AI for credit scoring or lending decisions?',
                  'Do you use AI for medical diagnosis or treatment recommendations?',
                  'Do you use AI for legal analysis or case strategy?',
                  'Do you use AI for hiring or employment decisions?'
                ],
                implications: [
                  'Credit scoring and lending AI may be classified as high-risk under EU AI Act and US regulations',
                  'Medical AI is classified as high-risk under EU AI Act Annex III',
                  'Legal AI may have special coverage requirements under ABA Rules',
                  'Employment AI may be classified as high-risk under EU AI Act and US regulations'
                ]
              },
              {
                category: 'AI SYSTEM CLASSIFICATION',
                desc: 'How your AI systems are classified determines your coverage obligations.',
                questions: [
                  'Do you develop or deploy high-risk AI systems?',
                  'Do you use third-party AI systems?',
                  'Do you modify or fine-tune AI systems?',
                  'Do you use general-purpose AI systems?'
                ],
                implications: [
                  'High-risk AI system operators have the most stringent coverage obligations',
                  'Users of high-risk AI systems have coverage obligations',
                  'Modifying AI systems may make you an operator with full coverage obligations',
                  'General-purpose AI systems may still be subject to transparency and disclosure requirements'
                ]
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#1A1A1A] p-6">
                <p className="text-[#C9A227] text-xl font-light mb-4">{item.category}</p>
                <p className="text-[#FFFFFF]/60 mb-4">{item.desc}</p>
                <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-2">
                  KEY QUESTIONS
                </p>
                <ul className="space-y-1 text-sm text-[#FFFFFF]/60 list-disc list-inside mb-4">
                  {item.questions.map((q, j) => (
                    <li key={j}>{q}</li>
                  ))}
                </ul>
                <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-2">
                  COVERAGE IMPLICATIONS
                </p>
                <ul className="space-y-1 text-sm text-[#C9A227] list-disc list-inside">
                  {item.implications.map((imp, j) => (
                    <li key={j}>{imp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: REGULATORY TIMELINE */}
      <section className="py-20 px-8 lg:px-20 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-4 text-center">
            REGULATORY TIMELINE
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            When do these regulations take effect?
          </h2>
          <p className="text-[#FFFFFF]/60 mb-16 max-w-3xl mx-auto text-center">
            AI coverage is not a future problem. It is happening now, in waves. Understanding the timeline is critical to understanding your urgency.
          </p>

          <div className="space-y-6">
            {[
              {
                wave: 'WAVE 1',
                date: 'JANUARY 1, 2026',
                desc: 'US state transparency laws take effect. California AB 2013 training-data disclosure, Illinois HB 3773, and the CCPA updates become enforceable.',
                affected: 'Organizations deploying AI that touches California or Illinois residents',
                urgency: 'IN FORCE',
                urgencyColor: '#C9A227'
              },
              {
                wave: 'WAVE 2',
                date: 'AUGUST 2, 2026',
                desc: 'EU AI Act Article 50 transparency enforcement begins for general-purpose AI, alongside California SB 942 content provenance. Chatbot identification and AI-generated content disclosure become mandatory.',
                affected: 'All organizations using AI systems accessible to EU users',
                urgency: 'IMMEDIATE',
                urgencyColor: '#C9A227'
              },
              {
                wave: 'WAVE 3',
                date: 'JANUARY 1, 2027',
                desc: 'Colorado SB 26-189 (ADMT) takes effect. Notice, disclosure, and opt-out for automated decision-making in consequential domains — the replacement for SB 24-205, repealed on May 14, 2026.',
                affected: 'Organizations operating in Colorado using AI for automated decisions',
                urgency: 'HIGH',
                urgencyColor: '#C9A227'
              },
              {
                wave: 'WAVE 4',
                date: 'DECEMBER 2, 2027',
                desc: 'EU AI Act Annex III enforcement. Full high-risk operator obligations for AI systems in education, employment, essential services, and certain other categories.',
                affected: 'Operators of high-risk AI systems in EU and organizations serving EU users',
                urgency: 'HIGH',
                urgencyColor: '#C9A227'
              },
              {
                wave: 'WAVE 5',
                date: 'AUGUST 2, 2028',
                desc: 'EU AI Act Annex I enforcement. Full enforcement for safety-critical AI systems (medical devices, transportation, etc.).',
                affected: 'Operators of safety-critical AI systems in EU and organizations serving EU users',
                urgency: 'CRITICAL',
                urgencyColor: '#C9A227'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#1A1A1A] p-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <p className="text-[#C9A227] text-2xl font-light">{item.wave}</p>
                    <p className="text-sm text-[#C9A227]">{item.date}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-[#FFFFFF]/60 mb-4">{item.desc}</p>
                    {isOmnibusDate(item.date) && <OmnibusSource className="mb-4" />}
                    <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-2">
                      AFFECTED ORGANIZATIONS
                    </p>
                    <p className="text-sm text-[#FFFFFF]/60 mb-2">{item.affected}</p>
                    <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-1">
                      URGENCY
                    </p>
                    <p className="text-sm font-light" style={{ color: item.urgencyColor }}>
                      {item.urgency}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: EXPOSURE MATRIX */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-4 text-center">
            EXPOSURE MATRIX
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Your industry + jurisdiction = your exposure.
          </h2>
          <p className="text-[#FFFFFF]/60 mb-16 max-w-3xl mx-auto text-center">
            This matrix shows the coverage exposure for common industry and jurisdiction combinations. Find your cell to understand your likely obligations.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-max border border-[#1A1A1A]">
              <thead>
                <tr>
                  <th className="border border-[#1A1A1A] p-4 text-left text-[#C9A227] text-sm font-light tracking-wider uppercase">
                    INDUSTRY / JURISDICTION
                  </th>
                  <th className="border border-[#1A1A1A] p-4 text-center text-[#C9A227] text-sm font-light tracking-wider uppercase">
                    EU
                  </th>
                  <th className="border border-[#1A1A1A] p-4 text-center text-[#C9A227] text-sm font-light tracking-wider uppercase">
                    US
                  </th>
                  <th className="border border-[#1A1A1A] p-4 text-center text-[#C9A227] text-sm font-light tracking-wider uppercase">
                    GLOBAL
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { industry: 'Healthcare', eu: 'HIGH (EU AI Act + GDPR/EHDS)', us: 'HIGH (HIPAA + State AI laws)', global: 'CRITICAL' },
                  { industry: 'Legal', eu: 'HIGH (EU AI Act + ABA-equivalent)', us: 'HIGH (ABA Rules + State AI laws)', global: 'CRITICAL' },
                  { industry: 'Finance', eu: 'HIGH (EU AI Act + DORA)', us: 'HIGH (SEC/FINRA + State AI laws)', global: 'CRITICAL' },
                  { industry: 'Government', eu: 'HIGH (EU AI Act + Public sector rules)', us: 'HIGH (FedRAMP + EO 14409)', global: 'CRITICAL' },
                  { industry: 'Enterprise (General)', eu: 'MEDIUM (EU AI Act transparency)', us: 'MEDIUM (State AI laws)', global: 'HIGH' },
                  { industry: 'Education', eu: 'MEDIUM (EU AI Act)', us: 'LOW-MEDIUM (State AI laws)', global: 'MEDIUM' },
                  { industry: 'Retail/E-commerce', eu: 'LOW-MEDIUM (EU AI Act transparency)', us: 'LOW (State AI laws)', global: 'MEDIUM' },
                  { industry: 'Media/Entertainment', eu: 'LOW (EU AI Act transparency)', us: 'LOW (State AI laws)', global: 'LOW-MEDIUM' }
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="border border-[#1A1A1A] p-4 text-[#FFFFFF]/60 font-light">{row.industry}</td>
                    <td className="border border-[#1A1A1A] p-4 text-center text-[#FFFFFF]/60">{row.eu}</td>
                    <td className="border border-[#1A1A1A] p-4 text-center text-[#FFFFFF]/60">{row.us}</td>
                    <td className="border border-[#1A1A1A] p-4 text-center text-[#FFFFFF]/60">{row.global}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#C9A227] mt-4">
            Note: This matrix provides general guidance only. Your specific exposure may vary based on your exact use cases, system classifications, and other factors. Consult with legal counsel for a definitive assessment.
          </p>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#C9A227] mb-12" />
          <p className="text-[#C9A227] text-sm font-light tracking-wider uppercase mb-4">
            UNDERSTAND YOUR EXPOSURE
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Knowledge is the first step. Action is the next.
          </h2>
          <p className="text-[#FFFFFF]/60 mb-12 max-w-2xl mx-auto">
            Now that you understand your regulatory exposure, it is time to take action. The Interceptor provides structural coverage for all four waves of enforcement.
          </p>
          <a href="/vanguard" className="prague-btn">
            <span className="a-btn-line" />
            BEGIN ONBOARDING
          </a>
        </div>
      </section>
    </main>
  )
}