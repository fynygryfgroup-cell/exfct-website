"use client"

export default function VanguardPage() {
  return (
    <main className="bg-[#090909] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-6">
            THE VANGUARD
          </p>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Seven Seats. Direct Influence. Closed Application.
          </h1>
          <p className="text-xl lg:text-2xl text-[#aaaaaa] mb-12 max-w-3xl mx-auto">
            The Vanguard Cohort is not an early access program. It is a governing consortium that actively co-develops the Interceptor roadmap.
          </p>
        </div>
      </section>

      {/* SECTION 2: WHAT IS THE VANGUARD */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                WHAT IS THE VANGUARD
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                A Governing Consortium, Not an Early Access Program.
              </h2>
              <p className="text-[#aaaaaa] mb-8">
                The Vanguard Cohort consists of seven General Counsels and CISOs from organizations that understand the existential stakes of AI compliance. They are not beta testers. They are co-architects.
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  DIRECT ROADMAP INFLUENCE
                </p>
                <p className="text-[#aaaaaa]">
                  Vanguard members don't just provide feedback. They actively shape the Interceptor roadmap based on their front-line experience with enterprise AI breach attempts and regulatory exposure.
                </p>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  INTELLIGENCE EXCHANGE
                </p>
                <p className="text-[#aaaaaa]">
                  Anonymized cross-industry threat briefings every four months. Members brief us on emerging threats. We brief members on how we're addressing them. The loop is closed.
                </p>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  DESIGN PARTNERSHIPS
                </p>
                <p className="text-[#aaaaaa]">
                  Select members co-develop custom evaluation logic: sector-specific demographic bias rulesets, proprietary risk matrix alignment, and evaluation criteria built to your jurisdiction and tolerance thresholds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VANGUARD STRUCTURE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            CONSORTIUM STRUCTURE
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            How the Vanguard Operates.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            The Vanguard is designed to be a high-trust, high-impact collaboration between RTFCT and the organizations that will define the future of AI compliance.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-[#355663] p-6">
              <p className="text-[#e6ce7e] text-4xl font-bold mb-4">07</p>
              <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                FOUNDING SEATS
              </p>
              <p className="text-sm text-[#aaaaaa]">
                Maximum of seven General Counsels and CISOs. Each seat represents one organization. No more will be added.
              </p>
            </div>
            <div className="border border-[#355663] p-6">
              <p className="text-[#e6ce7e] text-4xl font-bold mb-4">✓</p>
              <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                SOVEREIGN VAULT REQUIRED
              </p>
              <p className="text-sm text-[#aaaaaa]">
                Vanguard membership requires the Sovereign Vault tier. This ensures dedicated infrastructure and the highest level of isolation.
              </p>
            </div>
            <div className="border border-[#355663] p-6">
              <p className="text-[#e6ce7e] text-4xl font-bold mb-4">∞</p>
              <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                NO ADDITIONAL COST
              </p>
              <p className="text-sm text-[#aaaaaa]">
                Vanguard membership is included with Sovereign Vault. There are no additional fees, no premium pricing, no upsells.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: MEMBER BENEFITS */}
      <section className="py-20 px-8 lg:px-20 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            MEMBER BENEFITS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 leading-tight">
            What Vanguard Members Receive.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl">
            Beyond direct roadmap influence, Vanguard members receive priority access, custom development, and intelligence that keeps them ahead of the regulatory curve.
          </p>
          
          <div className="space-y-8">
            {[
              {
                num: '01',
                title: 'ROADMAP CO-DEVELOPMENT',
                desc: 'Direct input into the Interceptor roadmap. Your regulatory exposure becomes our development priority. Quarterly roadmap review sessions with the RTFCT engineering team.'
              },
              {
                num: '02',
                title: 'CUSTOM EVALUATION LOGIC',
                desc: 'Co-develop proprietary evaluation criteria tailored to your industry, jurisdiction, and risk tolerance. This includes custom bias detection, proprietary risk matrix alignment, and sector-specific compliance rules.'
              },
              {
                num: '03',
                title: 'INTELLIGENCE BRIEFINGS',
                desc: 'Quarterly anonymized cross-industry threat briefings. Learn how other Vanguard members are addressing similar regulatory challenges. Share your own experiences to benefit the consortium.'
              },
              {
                num: '04',
                title: 'PRIORITY ACCESS',
                desc: 'First access to new Interceptor verticals, features, and enforcement capabilities. Priority support with 2-hour SLA for critical issues. Dedicated account management.'
              },
              {
                num: '05',
                title: 'DESIGN PARTNERSHIP OPPORTUNITIES',
                desc: 'Eligibility for paid design partnerships to co-develop custom Interceptor capabilities that benefit your specific use case. Terms negotiated individually based on scope and impact.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <div className="flex items-start gap-6">
                  <span className="text-[#e6ce7e] text-2xl font-bold flex-shrink-0">{item.num}</span>
                  <div>
                    <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">{item.title}</p>
                    <p className="text-[#aaaaaa]">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CURRENT STATUS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                CURRENT STATUS
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Five Seats Remaining.
              </h2>
              <p className="text-[#aaaaaa] mb-8">
                As of June 2026, two of the seven Vanguard seats have been filled. Five seats remain available for qualifying organizations.
              </p>
              <p className="text-[#e6ce7e] text-xl font-bold tracking-wider uppercase">
                WAVE 1 CLOSES AUGUST 2, 2026
              </p>
            </div>
            <div>
              <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-4">
                QUALIFICATION CRITERIA
              </p>
              <div className="space-y-6">
                <div>
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    ORGANIZATION TYPE
                  </p>
                  <p className="text-[#aaaaaa]">
                    Enterprise organizations with 500+ employees, or organizations in regulated industries (healthcare, legal, finance, government) regardless of size.
                  </p>
                </div>
                <div>
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    AI MATURITY
                  </p>
                  <p className="text-[#aaaaaa]">
                    Must have AI systems in production or planning to deploy within 6 months. Preference given to organizations with multiple AI systems or complex use cases.
                  </p>
                </div>
                <div>
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    REGULATORY EXPOSURE
                  </p>
                  <p className="text-[#aaaaaa]">
                    Must face significant regulatory compliance obligations (EU AI Act, US ADMT, HIPAA, SEC/FINRA, FedRAMP, etc.).
                  </p>
                </div>
                <div>
                  <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                    COMMITMENT
                  </p>
                  <p className="text-[#aaaaaa]">
                    Must commit to Sovereign Vault tier (7,500/month base) for minimum 12 months. Must participate in quarterly roadmap reviews.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: APPLICATION PROCESS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            APPLICATION PROCESS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            How to Apply for the Vanguard Cohort.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            The Vanguard application is not a form. It is a conversation about mutual fit and shared commitment to defining the future of AI compliance.
          </p>
          
          <div className="max-w-2xl mx-auto">
            <div className="space-y-12">
              {[
                {
                  num: '01',
                  title: 'INITIAL INQUIRY',
                  desc: 'Submit your organization details through the Sovereign Vault onboarding process. We review within five business days.',
                  time: '5 business days'
                },
                {
                  num: '02',
                  title: 'QUALIFICATION REVIEW',
                  desc: 'We assess your organization against the Vanguard criteria: enterprise scale, AI maturity, regulatory exposure, and commitment capacity.',
                  time: '5-10 business days'
                },
                {
                  num: '03',
                  title: 'INTRODUCTORY CALL',
                  desc: 'A conversation with the RTFCT founding team to discuss your AI compliance challenges, our architecture, and the Vanguard value proposition.',
                  time: '1 week from qualification'
                },
                {
                  num: '04',
                  title: 'TECHNICAL REVIEW',
                  desc: 'A deep dive into your AI system topology and compliance requirements to ensure the Interceptor architecture can meet your needs.',
                  time: '1-2 weeks from introductory call'
                },
                {
                  num: '05',
                  title: 'VANGUARD OFFER',
                  desc: 'If mutual fit is confirmed, we extend a Vanguard seat offer with customized terms. You have 30 days to accept.',
                  time: '30 days to accept'
                },
                {
                  num: '06',
                  title: 'ONBOARDING',
                  desc: 'Sovereign Vault provisioning, VLT initialization, policy mapping, and Vanguard orientation. You are enforcement-ready before Wave 1.',
                  time: '2-4 weeks from acceptance'
                }
              ].map((item, i) => (
                <div key={i} className="border-t border-[#355663] pt-8">
                  <div className="flex items-start gap-6">
                    <span className="text-[#e6ce7e] text-3xl font-bold flex-shrink-0">{item.num}</span>
                    <div className="flex-1">
                      <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">{item.title}</p>
                      <p className="text-[#aaaaaa] mb-2">{item.desc}</p>
                      <p className="text-xs text-[#666666]">Typical timeline: {item.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            JOIN THE CONSORTIUM
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Shape the Future of AI Compliance.
          </h2>
          <p className="text-[#aaaaaa] mb-12 max-w-2xl mx-auto">
            Five seats remain. Wave 1 closes August 2, 2026. The organizations that join the Vanguard will not just survive the compliance storm - they will define how it is weathered.
          </p>
          <a 
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block px-10 py-4 bg-[#e6ce7e] text-[#090909] hover:bg-opacity-90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
          >
            APPLY FOR VANGUARD →
          </a>
          <p className="text-sm text-[#666666] mt-6">
            Access is negotiated during Sovereign Vault onboarding. Five seats remaining.
          </p>
        </div>
      </section>
    </main>
  )
}