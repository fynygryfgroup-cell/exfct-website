import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "United States — Wave 2: The Confusing & Contradictory AI Laws | RTFCT",
  description: "2026 is the most active year for AI legislation. Wave 1 hit in January. Wave 2 is here. Without federal preemption, CISOs and GCs face an impossible patchwork. RTFCT unifies it all.",
};

const WAVE_2_LAWS = [
  {
    name: "Colorado SB 24-205",
    status: "IN EFFECT",
    penalty: "$20,000 PER VIOLATION • UNCAPPED",
    description: "The first comprehensive US state AI law. A single high-risk decision can eclipse a full year of structural coverage.",
    impact: "Duty of care for developers and deployers to prevent algorithmic discrimination in consequential decisions (housing, lending, healthcare, employment).",
  },
  {
    name: "California SB 53 / AB 2013 / SB 942",
    status: "PHASED IN THROUGH 2026",
    penalty: "UP TO $2,500 PER VIOLATION",
    description: "Mandates training dataset disclosures, safety frameworks for frontier models, and watermarking for AI media.",
    impact: "Affects developers, platforms, and employers deploying Generative AI or frontier models in CA.",
  },
  {
    name: "Texas RAIGA",
    status: "IN EFFECT",
    penalty: "UP TO $10,000 PER INFRACTION",
    description: "Prohibits AI models designed to induce self-harm, deceive voters, or systematically discriminate.",
    impact: "Entities deploying automated decision systems touching Texas residents.",
  },
  {
    name: "Utah AI Policy Act (SB 149)",
    status: "ENFORCED SINCE MAY 2024",
    penalty: "UP TO $2,500 PER VIOLATION",
    description: "Mandates clear commercial disclosures when consumers interact with generative AI.",
    impact: "Any entity using AI for consumer interactions or customer service in Utah.",
  },
  {
    name: "NYC Local Law 144",
    status: "ENFORCED SINCE JULY 2023",
    penalty: "$500 FIRST VIOLATION • $1,500 SUBSEQUENT",
    description: "Mandates independent annual bias audits for AI tools used in hiring or promotion decisions in NYC.",
    impact: "Employers and employment agencies using AI/automated hiring tools within NYC.",
  },
];

const FEDERAL_LAWS = [
  {
    name: "Executive Order 14409",
    status: "REVIEW WINDOW: JUNE 2, 2026",
    penalty: "PERMANENT FEDERAL RECORD",
    description: "The 'voluntary' 30-day federal review places model documentation into the permanent record.",
    impact: "Absence of history reads as evidence of negligence. Your models are now in the permanent record.",
  },
  {
    name: "FTC Act (Section 5 Enforcement)",
    status: "ACTIVELY ENFORCED",
    penalty: "UP TO $51,744 PER VIOLATION",
    description: "Leverages existing statutory authority to prosecute 'unfair or deceptive practices' related to AI.",
    impact: "All commercial enterprises marketing AI capabilities or utilizing customer data for training.",
  },
  {
    name: "EEOC Algorithmic Accountability Mandates",
    status: "ACTIVE GUIDANCE",
    penalty: "BACK PAY + COMPENSATORY DAMAGES",
    description: "Enforces Title VII against employers using automated hiring tools that result in unlawful disparate impact.",
    impact: "Any US employer using AI for hiring, performance evaluation, or layoffs.",
  },
];

export default function JurisdictionsUnitedStatesPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      {/* Hero Section */}
      <section className="px-8 lg:px-20 pt-32 pb-24 text-center">
        <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
          Wave 2: The Confusing & Contradictory AI Laws
        </p>
        <h1 className="uppercase font-light text-[clamp(2rem,4vw,3.5rem)] leading-tight mb-8 max-w-5xl mx-auto">
          Taking Hold in America
        </h1>
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed">
          2026 is the most active year for AI legislation in history. Wave 1 hit in January with EO 14409.
          Wave 2 is here now: a widening lattice of state statutes with incompatible definitions,
          staggered effective dates, and uncapped per-violation exposure. Without federal preemption
          or guidance, CISOs and General Counsels face an impossible compliance burden.
        </p>
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed">
          There is no federal layer to reconcile them. No single policy document can keep pace.
          Structure can.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/plans" className="prague-btn">
            <span className="a-btn-line" />SEE COMPLIANCE PLANS
          </Link>
          <Link href="/exposure" className="prague-btn-bone">
            <span className="a-btn-line" />CALCULATE YOUR RISK
          </Link>
        </div>
      </section>

      {/* Wave 2: State Laws */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Wave 2: State-Level Chaos
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            The State Patchwork: No Two Are The Same
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {WAVE_2_LAWS.map((law) => (
              <article key={law.name} className="border border-white/10 p-8 flex flex-col">
                <p className="text-xs font-light tracking-[0.18em] uppercase mb-4 text-white/60">
                  {law.status}
                </p>
                <h3 className="text-xl font-light uppercase mb-4 leading-tight">{law.name}</h3>
                <div className="text-sm tracking-[0.06em] uppercase text-[#C9A227] mb-5">
                  {law.penalty}
                </div>
                <p className="text-sm font-normal text-white/70 leading-relaxed mb-4">
                  {law.description}
                </p>
                <p className="text-xs text-white/50 leading-relaxed mt-auto border-t border-white/5 pt-4">
                  {law.impact}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Federal Laws */}
      <section className="px-8 lg:px-20 py-24 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Wave 1: Federal Layer
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16">
            The Federal Framework
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEDERAL_LAWS.map((law) => (
              <article key={law.name} className="border border-white/10 p-8 flex flex-col">
                <p className="text-xs font-light tracking-[0.18em] uppercase mb-4 text-white/60">
                  {law.status}
                </p>
                <h3 className="text-xl font-light uppercase mb-4 leading-tight">{law.name}</h3>
                <div className="text-sm tracking-[0.06em] uppercase text-[#C9A227] mb-5">
                  {law.penalty}
                </div>
                <p className="text-sm font-normal text-white/70 leading-relaxed mb-4">
                  {law.description}
                </p>
                <p className="text-xs text-white/50 leading-relaxed mt-auto border-t border-white/5 pt-4">
                  {law.impact}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RTFCT Solution */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
            The Only Structural Solution
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-tight mb-8">
            RTFCT Covers This Jurisdiction, And Every Other One, From Day One
          </h2>
          <p className="text-lg text-white/70 mb-8 leading-relaxed">
            While regulators scramble and laws multiply, RTFCT provides a single structural
            compliance layer that satisfies the strictest common denominator across every
            regime. One interceptor. One evidence ledger. One policy framework. Total coverage.
          </p>
          <p className="text-lg text-white/70 mb-12 leading-relaxed">
            Your AI systems are already in the permanent record. Your compliance should be too.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/product" className="prague-btn">
              <span className="a-btn-line" />SEE HOW RTFCT WORKS
            </Link>
            <Link href="/plans" className="prague-btn-bone">
              <span className="a-btn-line" />GET COVERAGE
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}