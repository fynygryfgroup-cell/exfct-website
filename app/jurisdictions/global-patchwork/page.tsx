import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Global Patchwork — The Multi-Layered Regulatory Environment | RTFCT",
  description: "AI regulation operates across municipal, state, national, international, and multilateral levels. RTFCT is the only solution that works across all of them.",
}

const REGULATORY_LEVELS = [
  {
    level: "Municipal & Local",
    focus: "Consumer protection, labor rights, algorithmic fairness",
    examples: ["NYC Local Law 144 (AEDT)", "Chicago Algorithmic Video Interviews", "San Francisco Facial Recognition"],
    penalty: "$500-$10,000 per violation + class action",
    description: "Local ordinances focus heavily on consumer protection, labor rights, and algorithmic fairness in local employment decisions.",
  },
  {
    level: "State & Regional",
    focus: "General AI governance, training data disclosures, consumer transparency",
    examples: ["Colorado SB 24-205", "California SB 942 / AB 2013", "Texas RAIGA", "Utah SB 149"],
    penalty: "$2,500-$20,000 per violation, uncapped",
    description: "States serve as the primary sandbox for broad AI regulation in the U.S.",
  },
  {
    level: "Federal & National",
    focus: "National competitiveness, defense AI, federal procurement",
    examples: ["EO 14409", "FTC Section 5", "EEOC Algorithmic Accountability"],
    penalty: "$51,744 per violation, algorithmic disgorgement",
    description: "Federal regulation balances Executive Orders against agency-driven enforcement.",
  },
  {
    level: "International",
    focus: "Comprehensive horizontal legislation with extraterritorial reach",
    examples: ["EU AI Act", "UK AI Principles", "China Generative AI Measures"],
    penalty: "€35M or 7% global turnover (EU)",
    description: "Jurisdictions outside the U.S. have enacted comprehensive, horizontal legislation.",
  },
  {
    level: "Multilateral",
    focus: "International consensus, human rights, AI ethics",
    examples: ["Council of Europe Framework Convention", "UN AI Resolution", "OECD AI Principles"],
    penalty: "Diplomatic pressure, trade restrictions",
    description: "Multilateral bodies set foundational frameworks that influence local courts.",
  },
]

const BUSINESS_TIERS = [
  {
    tier: "Small & Medium Businesses",
    opportunity: "Achieve operational scale previously reserved for large corporations",
    risk: "Vicarious liability from third-party SaaS vendors, over-reliance on unverified output",
    useCases: ["Agency-level content & instant lead qualification", "Recruiting scaling & turnkey onboarding", "24/7 customer operations & cost reductions"],
  },
  {
    tier: "Mid-Market Companies",
    opportunity: "Highest relative efficiency improvements, compete with enterprise incumbents",
    risk: "Governance gap - large enough for scrutiny but lacking risk-management budgets",
    useCases: ["Hyper-personalization at scale", "Predictive pipeline analytics", "Global talent matching & workforce planning"],
  },
  {
    tier: "Large Enterprise",
    opportunity: "Full system autonomy, predictive market positioning, internal tool generation",
    risk: "High systemic complexity, fragmented compliance across global jurisdictions",
    useCases: ["Supply chain resilience & automated legacy refactoring", "Continuous anomaly & fraud detection", "Automated regulatory compliance"],
  },
]

const COMPLIANCE_ACTION_PLAN = [
  {
    step: "1",
    action: "Conduct an AI Inventory",
    description: "Map every algorithm, automated tool, and generative model currently deployed internally or offered commercially.",
  },
  {
    step: "2",
    action: "Determine Jurisdiction & Risk Class",
    description: "Check if systems fall under EU AI Act Annex III High Risk, Colorado/California consequential decision systems, or NYC AEDTs.",
  },
  {
    step: "3",
    action: "Establish Human-in-the-Loop Safeguards",
    description: "Ensure high-impact decisions undergo human review and offer opt-out mechanisms.",
  },
  {
    step: "4",
    action: "Implement Technical Disclosures",
    description: "Embed latent provenance watermarking and user notices across all generative outputs.",
  },
  {
    step: "5",
    action: "Protection Against Algorithmic Disgorgement",
    description: "Prevent non-compliant data ingestion, protecting your core IP from FTC enforcement.",
  },
]

export default function JurisdictionsGlobalPatchworkPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      <section className="px-8 lg:px-20 pt-32 pb-24 text-center">
        <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
          Multi-Layered Regulatory Environment
        </p>
        <h1 className="uppercase font-light text-[clamp(2rem,4vw,3.5rem)] leading-tight mb-8 max-w-5xl mx-auto">
          Navigating the Global AI Patchwork
        </h1>
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed">
          Deploying AI over the next five years transitions from experimental competitive advantage
          to foundational corporate infrastructure. This shift brings distinct operational realities,
          technological developments, and regulatory frameworks across multiple levels.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/product" className="prague-btn"><span className="a-btn-line" />SEE HOW RTFCT WORKS</Link>
          <Link href="/coverage" className="prague-btn-bone"><span className="a-btn-line" />TRACK GLOBAL REGULATIONS</Link>
        </div>
      </section>

      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">5 Levels of Regulation</p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            The Regulatory Hierarchy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REGULATORY_LEVELS.map((level) => (
              <article key={level.level} className="border border-white/10 p-8 flex flex-col">
                <p className="text-xs font-light tracking-[0.18em] uppercase mb-4 text-white/60">{level.level}</p>
                <div className="text-sm tracking-[0.06em] uppercase text-[#C9A227] mb-4">{level.focus}</div>
                <p className="text-sm text-white/70 leading-relaxed mb-4">{level.description}</p>
                <ul className="text-xs text-white/50 space-y-1 mt-auto border-t border-white/5 pt-4">
                  {level.examples.map((ex, i) => (
                    <li key={i}>• {ex}</li>
                  ))}
                </ul>
                <p className="text-xs text-white/50 tracking-[0.06em] uppercase mt-4">{level.penalty}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 lg:px-20 py-24 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">By Business Scale</p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            AI Adoption Spectrum
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BUSINESS_TIERS.map((tier) => (
              <article key={tier.tier} className="border border-white/10 p-8 flex flex-col">
                <h3 className="text-xl font-light uppercase mb-4">{tier.tier}</h3>
                <div className="mb-6">
                  <p className="text-sm font-medium text-white mb-2">Opportunity:</p>
                  <p className="text-sm text-white/70 leading-relaxed">{tier.opportunity}</p>
                </div>
                <div className="mb-6">
                  <p className="text-sm font-medium text-white mb-2">Risk:</p>
                  <p className="text-sm text-white/70 leading-relaxed">{tier.risk}</p>
                </div>
                <div className="mt-auto border-t border-white/5 pt-4">
                  <p className="text-xs font-medium text-white/60 mb-2">Use Cases:</p>
                  <ul className="text-xs text-white/50 space-y-1">
                    {tier.useCases.map((uc, i) => (
                      <li key={i}>• {uc}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">Compliant-by-Design</p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            What Structural Compliance Means
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPLIANCE_ACTION_PLAN.map((step) => (
              <article key={step.step} className="border border-white/10 p-8 flex flex-col text-center">
                <div className="text-3xl font-light mb-4 text-white/60">Step {step.step}</div>
                <h3 className="text-lg font-light uppercase mb-4">{step.action}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">The Only Structural Solution</p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-tight mb-8">
            RTFCT: Compliant-by-Design Across All Levels
          </h2>
          <p className="text-lg text-white/70 mb-8 leading-relaxed">
            From municipal ordinances to multilateral treaties, AI regulation is complex and
            constantly evolving. RTFCT provides a single structural layer that satisfies
            compliance requirements across all regulatory levels—automatically and continuously.
          </p>
          <p className="text-lg text-white/70 mb-12 leading-relaxed">
            Whether you are an SMB using off-the-shelf tools or an enterprise with custom
            agent networks, RTFCT ensures your AI systems are compliant-by-design.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/product" className="prague-btn"><span className="a-btn-line" />SEE HOW RTFCT WORKS</Link>
            <Link href="/plans" className="prague-btn-bone"><span className="a-btn-line" />GET GLOBAL COMPLIANCE</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
