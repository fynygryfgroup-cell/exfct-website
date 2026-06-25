"use client"

export default function PricingPage() {
  return (
    <main className="bg-[#090909] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-6">
            PRICING
          </p>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Simple, Transparent, Predictable.
          </h1>
          <p className="text-xl lg:text-2xl text-[#aaaaaa] mb-12 max-w-3xl mx-auto">
            No per-interaction fees. No hidden costs. No surprises when regulators come calling.
          </p>
        </div>
      </section>

      {/* SECTION 2: PRICING PHILOSOPHY */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
                WHY THIS MODEL
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Compliance Should Not Be a Variable Cost.
              </h2>
              <p className="text-[#aaaaaa] mb-8">
                The cost of non-compliance is not per-interaction. It is existential. Your pricing model should reflect that reality.
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  NO PER-INTERACTION FEES
                </p>
                <p className="text-[#aaaaaa]">
                  We don't charge you more for using your AI systems more. Compliance infrastructure should scale with your usage, not punish it.
                </p>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  NO HIDDEN COSTS
                </p>
                <p className="text-[#aaaaaa]">
                  Storage, egress, support - it is all included. The price you see is the price you pay.
                </p>
              </div>
              <div>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  NO SURPRISES
                </p>
                <p className="text-[#aaaaaa]">
                  Regulatory enforcement does not come with a warning. Neither should your compliance costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TIERS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            TIERS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            Choose Your Level of Sovereignty.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            From community substrate to dedicated infrastructure. Each tier provides the same structural compliance guarantees.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* TIER 1: COMMUNITY */}
            <div className="border border-[#355663] p-8 flex flex-col">
              <div className="mb-8">
                <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-2">
                  TIER 1
                </p>
                <h3 className="text-2xl font-bold mb-4">Community Substrate</h3>
                <p className="text-3xl font-bold mb-2">$2,500 <span className="text-lg font-normal text-[#aaaaaa]">/ month</span></p>
                <p className="text-sm text-[#aaaaaa]">Multi-tenant infrastructure</p>
              </div>
              <div className="flex-grow">
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-4">
                  INCLUDES
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">VLT with 1,095-day anchor</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Interceptor Core (US ADMT)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Up to 5 AI systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">10TB R2 storage included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Community support</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-[#355663]">
                <a 
                  href="[VANGUARD_INTAKE_URL]"
                  className="inline-block w-full text-center px-8 py-3 border border-[#e6ce7e] text-[#e6ce7e] hover:bg-[#e6ce7e] hover:text-[#090909] transition-colors duration-300 text-sm tracking-wider uppercase"
                >
                  BEGIN ONBOARDING →
                </a>
              </div>
            </div>

            {/* TIER 2: SOVEREIGN */}
            <div className="border border-[#e6ce7e] p-8 flex flex-col bg-[#0a0a0a]">
              <div className="mb-8">
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  TIER 2
                </p>
                <h3 className="text-2xl font-bold mb-4">Sovereign Vault</h3>
                <p className="text-3xl font-bold mb-2">$7,500 <span className="text-lg font-normal text-[#aaaaaa]">/ month</span></p>
                <p className="text-sm text-[#aaaaaa]">Dedicated infrastructure, Vanguard eligible</p>
              </div>
              <div className="flex-grow">
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-4">
                  INCLUDES
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Dedicated Interceptor gateway</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Unlimited AI systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">50TB R2 storage included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Priority support (4hr SLA)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Vanguard Cohort eligibility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Custom policy mapping</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-[#e6ce7e]">
                <a 
                  href="[VANGUARD_INTAKE_URL]"
                  className="inline-block w-full text-center px-8 py-3 bg-[#e6ce7e] text-[#090909] hover:bg-opacity-90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
                >
                  BEGIN SOVEREIGN ONBOARDING →
                </a>
              </div>
            </div>

            {/* TIER 3: ENTERPRISE */}
            <div className="border border-[#355663] p-8 flex flex-col">
              <div className="mb-8">
                <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-2">
                  TIER 3
                </p>
                <h3 className="text-2xl font-bold mb-4">Enterprise Sovereign</h3>
                <p className="text-3xl font-bold mb-2">Custom <span className="text-lg font-normal text-[#aaaaaa]">/ month</span></p>
                <p className="text-sm text-[#aaaaaa]">Dedicated infrastructure, custom terms</p>
              </div>
              <div className="flex-grow">
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-4">
                  INCLUDES
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Everything in Sovereign Vault</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Dedicated account team</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">24/7 support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Custom SLA guarantees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Custom storage & retention</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#e6ce7e] mt-1">●</span>
                    <span className="text-[#aaaaaa]">Custom Interceptor verticals</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-[#355663]">
                <a 
                  href="[VANGUARD_INTAKE_URL]"
                  className="inline-block w-full text-center px-8 py-3 border border-[#355663] text-[#e6ce7e] hover:bg-[#355663] transition-colors duration-300 text-sm tracking-wider uppercase"
                >
                  CONTACT SALES →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERCEPTOR ADD-ONS */}
      <section className="py-20 px-8 lg:px-20 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            ADD-ONS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            Interceptor Verticals.
          </h2>
          <p className="text-[#aaaaaa] mb-16 max-w-3xl mx-auto text-center">
            Jurisdiction-specific enforcement layers. Available as add-ons to any tier.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: 'INTERCEPTOR EU',
                desc: 'EU AI Act enforcement. Articles 12, 19, and 72 structurally covered. EU data residency included.',
                price: '€7,500 / month base + €1,200 / AI system',
                min: '12-month minimum'
              },
              {
                name: 'INTERCEPTOR HIPAA',
                desc: 'Healthcare-specific enforcement. HIPAA compliance at inference time. PHI detection and redaction.',
                price: '$3,000 / month base + $600 / AI system',
                min: '6-month minimum'
              },
              {
                name: 'INTERCEPTOR LEGAL',
                desc: 'Legal industry enforcement. ABA Rules compliance. Law firm sub-vaults with client matter isolation.',
                price: '$3,500 / month base + $700 / AI system',
                min: '6-month minimum'
              },
              {
                name: 'INTERCEPTOR FINANCE',
                desc: 'Financial services enforcement. SEC/FINRA/DORA compliance. Market abuse detection.',
                price: '$4,000 / month base + $800 / AI system',
                min: '6-month minimum'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6">
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">{item.name}</p>
                <p className="text-[#aaaaaa] mb-4">{item.desc}</p>
                <div className="border-t border-[#355663] pt-4">
                  <p className="text-[#e6ce7e] font-bold">{item.price}</p>
                  <p className="text-xs text-[#666666] mt-1">{item.min}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FAQ */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4 text-center">
            FREQUENTLY ASKED
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center leading-tight">
            Questions About Pricing.
          </h2>
          
          <div className="space-y-6">
            {[
              {
                q: 'Why no per-interaction pricing?',
                a: 'Because compliance is not a usage-based cost. The regulatory exposure from a single non-compliant interaction can dwarf any per-interaction fee savings. We align our incentives with yours: we want you to use your AI systems more, not less.'
              },
              {
                q: 'What happens if we exceed our included storage?',
                a: 'Additional R2 storage is available at $0.015/GB/month. Unlike traditional cloud storage, there are no egress fees - your evidentiary chain is always accessible.'
              },
              {
                q: 'Can we mix tiers across our organization?',
                a: 'Yes. Different business units can be on different tiers. Each tier maintains complete isolation - there is no cross-contamination of evidentiary chains.'
              },
              {
                q: 'Is there a free trial?',
                a: 'No. This is not software you can trial. This is infrastructure you commit to. We offer a technical review of your AI system topology against the Interceptor enforcement model at no cost before you commit.'
              },
              {
                q: 'What is the cancellation policy?',
                a: '30 days notice. Your evidentiary chain remains accessible for the full 1,095-day anchor period from the date of your last interaction, regardless of cancellation.'
              }
            ].map((item, i) => (
              <div key={i} className="border-t border-[#355663] pt-6">
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-2">
                  {item.q}
                </p>
                <p className="text-[#aaaaaa]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#355663] text-sm font-medium tracking-wider uppercase mb-4">
            READY TO COMMIT
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Pricing That Matches the Stakes.
          </h2>
          <p className="text-[#aaaaaa] mb-12 max-w-2xl mx-auto">
            The cost of non-compliance is existential. The cost of compliance should be predictable. Choose your tier and begin onboarding.
          </p>
          <a 
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block px-10 py-4 bg-[#e6ce7e] text-[#090909] hover:bg-opacity-90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
          >
            BEGIN SOVEREIGN VAULT ONBOARDING →
          </a>
        </div>
      </section>
    </main>
  )
}