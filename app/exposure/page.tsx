"use client"

export default function ExposurePage() {
  return (
    <main className="bg-[#090909] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-6">
            EXPOSURE
          </p>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Map Your Regulatory Exposure.
          </h1>
          <p className="text-xl lg:text-2xl text-[#aaaaaa] mb-12 max-w-3xl mx-auto">
            Understand which AI regulations apply to your organization and when they take effect.
          </p>
        </div>
      </section>

      {/* SECTION 2: EXPOSURE ASSESSMENT */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            EXPOSURE ASSESSMENT
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            Which Regulations Apply to You?
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            AI compliance is not one-size-fits-all. Your exposure depends on your jurisdiction, industry, AI use cases, and system classifications. Use this assessment to understand your specific obligations.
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
                desc: 'Certain industries have additional AI compliance requirements beyond general regulations.',
                questions: [
                  'Are you in healthcare?',
                  'Are you in legal services?',
                  'Are you in financial services?',
                  'Are you a government contractor?'
                ],
                implications: [
                  'HIPAA and other healthcare regulations add additional AI compliance requirements',
                  'ABA Rules and legal ethics requirements add additional AI compliance requirements',
                  'SEC, FINRA, DORA, and other financial regulations add additional AI compliance requirements',
                  'FedRAMP, EO 14110, and other government requirements add additional AI compliance requirements'
                ]
              },
              {
                category: 'AI USE CASES',
                desc: 'Certain AI use cases are classified as high-risk and face stricter compliance requirements.',
                questions: [
                  'Do you use AI for credit scoring or lending decisions?',
                  'Do you use AI for medical diagnosis or treatment recommendations?',
                  'Do you use AI for legal analysis or case strategy?',
                  'Do you use AI for hiring or employment decisions?'
                ],
                implications: [
                  'Credit scoring and lending AI may be classified as high-risk under EU AI Act and US regulations',
                  'Medical AI is classified as high-risk under EU AI Act Annex III',
                  'Legal AI may have special compliance requirements under ABA Rules',
                  'Employment AI may be classified as high-risk under EU AI Act and US regulations'
                ]
              },
              {
                category: 'AI SYSTEM CLASSIFICATION',
                desc: 'How your AI systems are classified determines your compliance obligations.',
                questions: [
                  'Do you develop or deploy high-risk AI systems?',
                  'Do you use third-party AI systems?',
                  'Do you modify or fine-tune AI systems?',
                  'Do you use general-purpose AI systems?'
                ],
                implications: [
                  'High-risk AI system operators have the most stringent compliance obligations',
                  'Users of high-risk AI systems have compliance obligations',
                  'Modifying AI systems may make you an operator with full compliance obligations',
                  'General-purpose AI systems may still be subject to transparency and disclosure requirements'
                ]
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <p className="text-[#e6ce7e] text-xl font-bold mb-4">{item.category}</p>
                <p className="text-[#aaaaaa] mb-4">{item.desc}</p>
                <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-2">
                  KEY QUESTIONS
                </p>
                <ul className="space-y-1 text-sm text-[#aaaaaa] list-disc list-inside mb-4">
                  {item.questions.map((q, j) => (
                    <li key={j}>{q}</li>
                  ))}
                </ul>
                <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-2">
                  COMPLIANCE IMPLICATIONS
                </p>
                <ul className="space-y-1 text-sm text-[#e6ce7e] list-disc list-inside">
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
      <section className="py-20 px-8 lg:px-20 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            REGULATORY TIMELINE
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            When Do These Regulations Take Effect?
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            AI compliance is not a future problem. It is happening now, in waves. Understanding the timeline is critical to understanding your urgency.
          </p>
          
          <div className="space-y-6">
            {[
              {
                wave: 'WAVE 1',
                date: 'AUGUST 2, 2026',
                desc: 'EU AI Act Article 50 transparency enforcement begins. Chatbot identification and AI-generated content disclosure become mandatory.',
                affected: 'All organizations using AI systems accessible to EU users',
                urgency: 'IMMEDIATE',
                urgencyColor: '#E85D04'
              },
              {
                wave: 'WAVE 2',
                date: 'JANUARY 1, 2027',
                desc: 'US ADMT compliance. Colorado SB 26-189 and California CCPA Automated Decision-Making rules become enforceable.',
                affected: 'Organizations operating in Colorado and California using AI for automated decisions',
                urgency: 'HIGH',
                urgencyColor: '#C9A84C'
              },
              {
                wave: 'WAVE 3',
                date: 'DECEMBER 2, 2027',
                desc: 'EU AI Act Annex III enforcement. Full high-risk operator obligations for AI systems in education, employment, essential services, and certain other categories.',
                affected: 'Operators of high-risk AI systems in EU and organizations serving EU users',
                urgency: 'HIGH',
                urgencyColor: '#C9A84C'
              },
              {
                wave: 'WAVE 4',
                date: 'AUGUST 2, 2028',
                desc: 'EU AI Act Annex I enforcement. Full enforcement for safety-critical AI systems (medical devices, transportation, etc.).',
                affected: 'Operators of safety-critical AI systems in EU and organizations serving EU users',
                urgency: 'CRITICAL',
                urgencyColor: '#E85D04'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <p className="text-[#e6ce7e] text-2xl font-bold">{item.wave}</p>
                    <p className="text-sm text-[#666666]">{item.date}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-[#aaaaaa] mb-4">{item.desc}</p>
                    <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-2">
                      AFFECTED ORGANIZATIONS
                    </p>
                    <p className="text-sm text-[#aaaaaa] mb-2">{item.affected}</p>
                    <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-1">
                      URGENCY
                    </p>
                    <p className="text-sm font-bold" style={{ color: item.urgencyColor }}>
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
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            EXPOSURE MATRIX
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            Your Industry + Jurisdiction = Your Exposure.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            This matrix shows the compliance exposure for common industry and jurisdiction combinations. Find your cell to understand your likely obligations.
          </p>
          
          <div className="overflow-x-auto">
            <table className="w-full min-w-max border border-[#355663]">
              <thead>
                <tr>
                  <th className="border border-[#355663] p-4 text-left text-[#e6ce7e] text-sm font-medium tracking-wider uppercase">
                    INDUSTRY / JURISDICTION
                  </th>
                  <th className="border border-[#355663] p-4 text-center text-[#e6ce7e] text-sm font-medium tracking-wider uppercase">
                    EU
                  </th>
                  <th className="border border-[#355663] p-4 text-center text-[#e6ce7e] text-sm font-medium tracking-wider uppercase">
                    US
                  </th>
                  <th className="border border-[#355663] p-4 text-center text-[#e6ce7e] text-sm font-medium tracking-wider uppercase">
                    GLOBAL
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { industry: 'Healthcare', eu: 'HIGH (EU AI Act + HIPAA-equivalent)', us: 'HIGH (HIPAA + State AI laws)', global: 'CRITICAL' },
                  { industry: 'Legal', eu: 'HIGH (EU AI Act + ABA-equivalent)', us: 'HIGH (ABA Rules + State AI laws)', global: 'CRITICAL' },
                  { industry: 'Finance', eu: 'HIGH (EU AI Act + DORA)', us: 'HIGH (SEC/FINRA + State AI laws)', global: 'CRITICAL' },
                  { industry: 'Government', eu: 'HIGH (EU AI Act + Public sector rules)', us: 'HIGH (FedRAMP + EO 14110)', global: 'CRITICAL' },
                  { industry: 'Enterprise (General)', eu: 'MEDIUM (EU AI Act transparency)', us: 'MEDIUM (State AI laws)', global: 'HIGH' },
                  { industry: 'Education', eu: 'MEDIUM (EU AI Act)', us: 'LOW-MEDIUM (State AI laws)', global: 'MEDIUM' },
                  { industry: 'Retail/E-commerce', eu: 'LOW-MEDIUM (EU AI Act transparency)', us: 'LOW (State AI laws)', global: 'MEDIUM' },
                  { industry: 'Media/Entertainment', eu: 'LOW (EU AI Act transparency)', us: 'LOW (State AI laws)', global: 'LOW-MEDIUM' }
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="border border-[#355663] p-4 text-[#aaaaaa] font-medium">{row.industry}</td>
                    <td className="border border-[#355663] p-4 text-center text-[#aaaaaa]">{row.eu}</td>
                    <td className="border border-[#355663] p-4 text-center text-[#aaaaaa]">{row.us}</td>
                    <td className="border border-[#355663] p-4 text-center text-[#aaaaaa]">{row.global}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#666666] mt-4">
            Note: This matrix provides general guidance only. Your specific exposure may vary based on your exact use cases, system classifications, and other factors. Consult with legal counsel for a definitive assessment.
          </p>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            UNDERSTAND YOUR EXPOSURE
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Knowledge Is the First Step. Action Is the Next.
          </h2>
          <p className="text-[#aaaaaa] mb-12 max-w-2xl mx-auto">
            Now that you understand your regulatory exposure, it is time to take action. The Interceptor provides structural compliance for all four waves of enforcement.
          </p>
          <a 
            href="mailto:anthony@fynygryfgroup.com?subject=RTFCT+VANGUARD+APPLICATION"
            className="inline-block px-10 py-4 bg-[#e6ce7e] text-[#090909] hover:bg-opacity-90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
          >
            BEGIN ONBOARDING →
          </a>
        </div>
      </section>
    </main>
  )
}