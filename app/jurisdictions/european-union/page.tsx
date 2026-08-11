"use client"
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "European Union — The Global Standard-Setter | RTFCT",
  description: "The EU AI Act sets the global precedent. Even with delayed implementation, its requirements are reshaping AI compliance worldwide. RTFCT is the only structural solution.",
}

const EU_AI_ACT_TIMELINE = [
  {
    date: "Feb 2025",
    event: "Prohibitions Take Effect",
    description: "Unacceptable risk systems (social scoring, certain biometric uses) are banned.",
    penalty: "Up to €35M or 7% of total global annual turnover",
  },
  {
    date: "Aug 2025",
    event: "GPAI Rules Active",
    description: "General-Purpose AI systems must comply with transparency and risk management obligations.",
    penalty: "Up to €15M or 3% of total global annual turnover",
  },
  {
    date: "Aug 2026",
    event: "High-Risk System Rules",
    description: "Full enforcement for high-risk AI systems (Annex III) begins.",
    penalty: "Up to €35M or 7% of total global annual turnover",
  },
  {
    date: "2027",
    event: "Full Enforcement",
    description: "All provisions, including obligations for limited risk systems, are fully enforceable.",
    penalty: "Varies by violation type",
  },
]

const HIGH_RISK_SYSTEMS = [
  {
    category: "Biometric Identification",
    examples: "Facial recognition, fingerprint analysis, iris scanning",
    requirement: "Strict conformity assessment, CE marking, logging",
  },
  {
    category: "Critical Infrastructure",
    examples: "Energy, water, transport, healthcare management",
    requirement: "High-resilience cybersecurity, continuous monitoring",
  },
  {
    category: "Education & Vocational Training",
    examples: "AI-driven admissions, grading, career guidance",
    requirement: "Transparency, human oversight, bias prevention",
  },
  {
    category: "Employment & Worker Management",
    examples: "Hiring, performance evaluation, task allocation",
    requirement: "Impact assessments, worker notifications, opt-out rights",
  },
  {
    category: "Essential Services",
    examples: "Credit scoring, insurance underwriting, social benefits",
    requirement: "Fairness guarantees, explainability, appeal mechanisms",
  },
  {
    category: "Law Enforcement",
    examples: "Predictive policing, risk assessment, evidence analysis",
    requirement: "Strict safeguards, human judgment, audit trails",
  },
]

const COMPLIANCE_REQUIREMENTS = [
  {
    requirement: "Risk Management System",
    description: "Implement comprehensive risk assessment and mitigation throughout the AI system lifecycle.",
  },
  {
    requirement: "Data Governance",
    description: "Ensure training data quality, relevance, and compliance with data protection laws.",
  },
  {
    requirement: "Technical Documentation",
    description: "Maintain detailed system documentation, architecture, and decision-making processes.",
  },
  {
    requirement: "Record-Keeping",
    description: "Log all AI system operations for traceability and audit purposes.",
  },
  {
    requirement: "Transparency Obligations",
    description: "Inform users when interacting with AI systems and provide clear disclosures.",
  },
  {
    requirement: "Human Oversight",
    description: "Ensure human review for high-risk decisions and ability to override AI outputs.",
  },
  {
    requirement: "Accuracy & Robustness",
    description: "Maintain high levels of accuracy, cybersecurity, and resilience against attacks.",
  },
]

export default function JurisdictionsEuropeanUnionPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      {/* HERO */}
      <section className="px-8 lg:px-20 pt-32 pb-24 text-center">
        <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
          The Global Standard-Setter
        </p>
        <h1 className="uppercase font-light text-[clamp(2rem,4vw,3.5rem)] leading-tight mb-8 max-w-5xl mx-auto">
          EU AI Act: Even with Delayed Implementation
        </h1>
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed">
          The EU AI Act is the most advanced and industry-setting AI regulation in the world.
          Even with the reduced implementation schedule, its requirements are reshaping
          global AI compliance. Companies that ignore it do so at their peril.
        </p>
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed">
          The Act establishes a risk-based framework that categorizes AI systems and imposes
          obligations proportional to the risk they pose. Non-compliance means fines up to
          €35M or 7% of global annual turnover.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/product" className="prague-btn">
            <span className="a-btn-line" />
            SEE HOW RTFCT COMPLIES
          </Link>
          <Link href="/resources/whitepapers" className="prague-btn-bone">
            <span className="a-btn-line" />
            READ EU AI ACT ANALYSIS
          </Link>
        </div>
      </section>

      {/* IMPLEMENTATION TIMELINE */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Implementation Timeline
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16 max-w-4xl mx-auto">
            The Phased Rollout: What's Enforced When
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EU_AI_ACT_TIMELINE.map((item) => (
              <article
                key={item.date}
                className="border border-white/10 p-8 flex flex-col text-center"
              >
                <div className="text-2xl font-light mb-4 text-white/60">{item.date}</div>
                <h3 className="text-lg font-light uppercase mb-4 leading-tight">
                  {item.event}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mb-6">
                  {item.description}
                </p>
                <p className="text-xs text-[#C9A227] tracking-[0.06em] uppercase mt-auto border-t border-white/5 pt-4">
                  {item.penalty}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HIGH-RISK SYSTEMS */}
      <section className="px-8 lg:px-20 py-24 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Annex III
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16 max-w-4xl mx-auto">
            High-Risk AI Systems: Strict Compliance Required
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGH_RISK_SYSTEMS.map((system) => (
              <article
                key={system.category}
                className="border border-white/10 p-8 flex flex-col"
              >
                <h3 className="text-lg font-light uppercase mb-4 leading-tight">
                  {system.category}
                </h3>
                <p className="text-sm text-white/60 mb-4">{system.examples}</p>
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                  {system.requirement}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLIANCE REQUIREMENTS */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4 text-center">
            Structural Obligations
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-center mb-16 max-w-4xl mx-auto">
            What the EU AI Act Requires
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPLIANCE_REQUIREMENTS.map((req, index) => (
              <article
                key={req.requirement}
                className="border border-white/10 p-8 flex flex-col"
              >
                <div className="text-sm text-[#C9A227] mb-4">
                  Requirement {index + 1}
                </div>
                <h3 className="text-lg font-light uppercase mb-4 leading-tight">
                  {req.requirement}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  {req.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE RTFCT SOLUTION */}
      <section className="px-8 lg:px-20 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
            The Only Structural Solution
          </p>
          <h2 className="uppercase font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-tight mb-8">
            RTFCT: Compliant-by-Design for the EU AI Act
          </h2>
          <p className="text-lg text-white/70 mb-8 leading-relaxed">
            RTFCT doesn't just help you comply with the EU AI Act—it makes compliance automatic.
            Our structural approach embeds compliance requirements directly into your AI infrastructure:
          </p>
          <ul className="text-left max-w-2xl mx-auto mb-12 space-y-4 text-lg text-white/70">
            <li className="border-b border-white/10 pb-4">
              <strong className="text-white">Zero-Trust Input/Output Filtering:</strong> Every prompt and
              output is evaluated in real-time against EU AI Act requirements.
            </li>
            <li className="border-b border-white/10 pb-4">
              <strong className="text-white">Automated Audit Logging:</strong> Cryptographically-signed
              records of every AI interaction, ready for regulator scrutiny.
            </li>
            <li className="border-b border-white/10 pb-4">
              <strong className="text-white">Protection Against Algorithmic Disgorgement:</strong> 
              Prevents non-compliant data ingestion, protecting your core IP.
            </li>
            <li className="text-lg text-white/70">
              <strong className="text-white">Continuous Compliance:</strong> As EU requirements evolve,
              RTFCT updates automatically—no re-architecture needed.
            </li>
          </ul>
          <p className="text-lg text-white/70 mb-12 leading-relaxed">
            The EU AI Act is just the beginning. With RTFCT, you're not just compliant today—
            you're future-proof.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/product" className="prague-btn">
              <span className="a-btn-line" />
              SEE HOW RTFCT WORKS
            </Link>
            <Link href="/plans" className="prague-btn-bone">
              <span className="a-btn-line" />
              GET EU COMPLIANCE
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        section {
          position: relative;
        }
        ul {
          list-style: none;
          padding: 0;
        }
      `}</style>
    </main>
  )
}
