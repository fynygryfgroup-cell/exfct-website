"use client"

import Link from "next/link"
import ComplianceTable from "@/components/marketing/ComplianceTable"

export default function CompliancePage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-montserrat">
      {/* HERO */}
      <section className="min-h-[70vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-6">
            COMPLIANCE
          </p>
          <h1 className="font-montserrat text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            Compliance Architecture
          </h1>
          <p className="font-montserrat text-xl lg:text-2xl text-prague-bone/60 max-w-3xl mx-auto">
            Structural compliance mapped to every framework that matters. Not aspirational policy documents. Infrastructure-level enforcement with cryptographic proof.
          </p>
        </div>
      </section>

      {/* THE COMPLIANCE DIVIDE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4 text-center">
            THE COMPLIANCE DIVIDE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            Aspirational vs. Structural
          </h2>

          <ComplianceTable
            headers={["Aspirational Governance", "Structural Compliance (RTFCT)"]}
            rows={[
              ['"We have a policy."', '"We have cryptographic proof."'],
              ['"We will audit later."', '"We enforce in real time."'],
              ['"Trust us."', '"Prove it."'],
              ["Reactive", "Proactive"],
              ["Vulnerable to fines", "Audit-ready"],
              ["Dashboard exports", "Court-ready evidentiary packages"],
            ]}
          />

          <p className="text-prague-bone/60 mt-8 max-w-3xl mx-auto text-center">
            The divide is clear. On one side: hope. On the other: mathematical certainty. RTFCT provides the structural architecture to prove compliance, not just promise it.
          </p>
        </div>
      </section>

      {/* SEC COMPLIANCE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            SECURITIES AND EXCHANGE COMMISSION
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-normal mb-8 leading-tight">
            SEC AI Compliance
          </h2>
          <p className="text-prague-bone/60 mb-8">
            The SEC requires investment advisers and broker-dealers to maintain books and records demonstrating compliance with fiduciary duties when using AI-driven tools. RTFCT provides structural coverage.
          </p>

          <ComplianceTable
            headers={["Requirement", "SEC Rule", "RTFCT Coverage"]}
            rows={[
              ["AI-assisted investment advice documentation", "Investment Advisers Act Sec. 204", "Automated: Every AI interaction logged with SHA3-256 signature"],
              ["Algorithmic trading oversight", "Reg SCI / Reg ATS", "Automated: Inference-time policy evaluation and blocking"],
              ["Client communication records", "Rule 17a-4", "Automated: 1,095-day immutable retention exceeds 3-year requirement"],
              ["Market abuse detection", "Reg SHO / Rule 10b-5", "Automated: Real-time pattern detection in AI-generated content"],
              ["Supervisory procedures for AI tools", "FINRA Rule 3110", "Automated: Policy matrix enforcement at system layer"],
            ]}
          />
        </div>
      </section>

      {/* FINRA COMPLIANCE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            FINANCIAL INDUSTRY REGULATORY AUTHORITY
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-normal mb-8 leading-tight">
            FINRA AI Oversight
          </h2>
          <p className="text-prague-bone/60 mb-8">
            FINRA member firms using AI for customer-facing activities must maintain comprehensive supervision and documentation. RTFCT automates the compliance infrastructure that FINRA expects.
          </p>

          <ComplianceTable
            headers={["Requirement", "FINRA Rule", "RTFCT Coverage"]}
            rows={[
              ["Books and records retention", "Rule 4511", "Automated: Cryptographically sealed records with 1,095-day anchor"],
              ["Supervision of AI communications", "Rule 3110", "Automated: Interceptor evaluates every AI output against firm policy"],
              ["Suitability of AI recommendations", "Rule 2111 / Reg BI", "Automated: Policy enforcement ensures AI outputs align with suitability obligations"],
              ["Advertising and communications", "Rule 2210", "Automated: Disclosure appending per regulatory requirements"],
              ["Business continuity", "Rule 4370", "Structural: Immutable vault with geo-redundant storage"],
            ]}
          />
        </div>
      </section>

      {/* STATE RIA COMPLIANCE */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            STATE-REGISTERED INVESTMENT ADVISERS
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-normal mb-8 leading-tight">
            State RIA AI Requirements
          </h2>
          <p className="text-prague-bone/60 mb-8">
            State-registered investment advisers face AI compliance requirements from both state securities regulators and emerging ADMT laws. RTFCT provides multi-jurisdictional structural coverage.
          </p>

          <ComplianceTable
            headers={["Requirement", "Regulation", "RTFCT Coverage"]}
            rows={[
              ["AI transparency to clients", "State Uniform Securities Act", "Automated: Art. 50-equivalent disclosure at system layer"],
              ["Automated decision-making disclosure", "Colorado SB 26-189", "Automated: Policy enforcement with mandatory disclosure appending"],
              ["AI governance documentation", "California CCPA ADM", "Automated: Complete evidentiary chain of all AI interactions"],
              ["AI risk assessment", "Texas TRAIGA", "Automated: Real-time risk evaluation at inference time"],
              ["Multi-state compliance", "Various state AI laws", "Automated: Jurisdiction detection and state-specific policy enforcement"],
            ]}
          />
        </div>
      </section>

      {/* MUNICIPAL COMPLIANCE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            MUNICIPAL AND PUBLIC SECTOR
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-normal mb-8 leading-tight">
            Municipal AI Governance
          </h2>
          <p className="text-prague-bone/60 mb-8">
            Municipal governments deploying AI for constituent services, permitting, and public safety face unique accountability requirements. RTFCT provides the structural compliance infrastructure that public trust demands.
          </p>

          <ComplianceTable
            headers={["Requirement", "Framework", "RTFCT Coverage"]}
            rows={[
              ["Public records retention for AI decisions", "State public records laws", "Automated: 1,095-day immutable storage with FOIA-ready artifact generation"],
              ["Constituent rights and AI transparency", "Local AI ordinances", "Automated: Disclosure appending and decision audit trails"],
              ["Procurement AI compliance", "FedRAMP / StateRAMP", "Path: FedRAMP-ready infrastructure in development"],
              ["Bias and equity auditing", "EO 14110 / State EOs", "Automated: Policy matrix evaluation against equity standards"],
              ["Public safety AI oversight", "NIST AI RMF", "Automated: Real-time monitoring with blocking for safety violations"],
            ]}
          />
        </div>
      </section>

      {/* ROADMAP TEASER */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-prague-gold font-montserrat text-sm tracking-wider uppercase mb-4">
            REGULATORY ROADMAP
          </p>
          <h2 className="font-montserrat text-3xl lg:text-4xl font-normal mb-8 leading-tight">
            Enforcement Is Accelerating. We Are Ahead of It.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            RTFCT continuously maps emerging regulatory requirements to structural enforcement capabilities. As new frameworks take effect, your compliance infrastructure evolves automatically.
          </p>
          <Link
            href="/roadmap"
            className="inline-block px-10 py-4 border border-prague-gold text-prague-gold hover:bg-prague-gold/5 transition-colors duration-300 font-montserrat text-sm tracking-wider uppercase"
          >
            VIEW REGULATORY ROADMAP →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-slate font-montserrat text-sm tracking-wider uppercase mb-4">
            STRUCTURAL COMPLIANCE
          </p>
          <h2 className="font-montserrat text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            Stop Writing Policy Documents. Start Enforcing Them.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            The era of aspirational governance is over. RTFCT Interceptor provides the infrastructure-level enforcement that regulators require and your organization needs.
          </p>
          <Link
            href="/pricing"
            className="inline-block px-10 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-montserrat text-sm tracking-wider uppercase font-medium"
          >
            VIEW PRICING →
          </Link>
        </div>
      </section>
    </main>
  )
}
