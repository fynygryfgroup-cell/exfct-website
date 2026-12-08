import type { Metadata } from "next"
import {
  EnforcementDossierPage,
  type EnforcementDossier,
} from "@/components/marketing"

export const metadata: Metadata = {
  title: "Government Enforcement — EXFCT Verticals",
  description:
    "Trump EO 14409 (June 2, 2026), NIST AI RMF, and Commercial Sovereign single-tenant isolation (FedRAMP authorization in progress).",
}

const dossier: EnforcementDossier = {
  eyebrow: "VERTICAL ENFORCEMENT · GOVERNMENT",
  title: "GOVERNMENT ENFORCEMENT. STRUCTURAL TECHNICAL CONTROLS.",
  subtitle:
    "Trump EO 14409 (June 2, 2026), NIST AI RMF, and Commercial Sovereign single-tenant isolation (FedRAMP authorization in progress).",
  context:
    "Public-sector AI governance requires verifiable technical controls, inline policy enforcement, and tamper-evident cryptographic audit trails across federal, state, and municipal systems. Under Trump EO 14409 (June 2, 2026), NIST AI RMF, and state AI procurement statutes, agencies and federal contractors must preserve defensible operational records.",
  dates: [
    "JUNE 2, 2026 (IN FORCE): Trump EO 14409 establishes covered frontier model review and federal AI cyber defense standards",
    "IN FORCE: State AI procurement laws are active in Colorado, California, Texas, and Illinois",
    "AUGUST 2, 2026 (IN FORCE): EU AI Act Article 50 applies to public-facing AI systems",
    "JANUARY 1, 2027 (IMMINENT): Colorado SB 26-189 applies to covered ADMT decision-making",
    "COMMERCIAL SOVEREIGN GA: Single-tenant isolation available today; FedRAMP authorization in progress",
    "2027: StateRAMP adoption milestones for state-level AI procurement",
  ],
  scope:
    "Applies to all federal agencies, state agencies, municipal governments, public universities, law enforcement, public health departments, and government contractors using AI for constituent services, permitting, public safety, administration, or decision-making.",
  coverageHeading: "EXFCT GOVERNMENT COVERAGE",
  coverageIntro:
    "How the EXFCT Government Vertical meets the requirements structurally.",
  coverageItems: [
    {
      title: "EO 14409 (ADVANCED AI SECURITY)",
      requirement:
        "Establishes voluntary pre-release review for covered frontier models and prioritizes cyber defense of federal systems. EXFCT's VLT provides the governance logging and risk documentation that supports agency compliance.",
      solution:
        "The VLT provides complete AI governance logging with automated risk assessment documentation. Every AI system is logged with its governance framework, risk profile, and safety test results. NIST AI RMF alignment is built into the evidentiary structure.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "FEDRAMP (AUTHORIZATION PATH)",
      requirement:
        "Federal AI systems must meet FedRAMP Moderate or High authorization. Continuous monitoring is mandatory.",
      solution:
        "FedRAMP authorization is on the EXFCT roadmap; EXFCT is not FedRAMP authorized today. The VLT provides continuous monitoring logs with immutable audit trails. Every access, every change, and every inference is logged. Logs and control evidence export in formats that support an authorization package.",
      coverage: "STRUCTURAL COVERAGE (FEDRAMP ON ROADMAP)",
    },
    {
      title: "FISMA AND NIST SP 800-53",
      requirement:
        "Federal information systems must implement security controls, audit trails, and incident response.",
      solution:
        "All AI interactions are logged with NIST SP 800-53 compliant audit trails. Security control evidence is generated automatically. Incident response logs are immutable and include full forensic detail.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "STATE AI LAWS AND ADMT REQUIREMENTS",
      requirement:
        "State agencies must comply with state AI procurement standards, ADMT laws, and transparency requirements.",
      solution:
        "Jurisdiction-specific enforcement for Colorado SB 26-189, California AB 2013, Texas TRAIGA, and Illinois AI Video Interview Act. Every AI-generated constituent communication, permit decision, and administrative action is logged with state-specific evidentiary requirements.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "FOIA AND PUBLIC RECORDS",
      requirement:
        "Government AI systems and their outputs are subject to Freedom of Information Act and state public records requests.",
      solution:
        "FOIA-ready artifact generation. All AI interactions are logged in a format that is immediately producible under public records requests. Redaction workflows are automated for exempt information.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "EU AI ACT ARTICLE 12 (HIGH-RISK LOGGING) + ARTICLE 50 (TRANSPARENCY)",
      requirement:
        "High-risk AI systems used by public authorities must maintain automatic logs (Article 12). AI systems interacting with the public must disclose their AI nature (Article 50).",
      solution:
        "The VLT captures every government AI inference with full technical documentation, human oversight attestation, and transparency metadata. The evidentiary chain supports Article 12 logging for high-risk AI systems and Article 50 transparency for public-facing AI.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
  ],
  features: [
    {
      title: "FedRAMP Roadmap",
      description:
        "Controls designed against FedRAMP Moderate baselines. EXFCT is not FedRAMP authorized today.",
    },
    {
      title: "StateRAMP Alignment",
      description:
        "State-level procurement compliance for multi-state agencies.",
    },
    {
      title: "FOIA-Ready Artifact Generation",
      description:
        "All AI logs are producible under public records requests with automated redaction.",
    },
    {
      title: "Public Safety Audit Trail",
      description:
        "Law enforcement and emergency response AI decisions are logged with full evidentiary detail.",
    },
    {
      title: "Constituent Communication Logging",
      description:
        "All AI-generated constituent communications are preserved with transparency and accountability metadata.",
    },
  ],
  pricing: {
    label: "GOVERNMENT VERTICAL",
    note:
      "12-month minimum commitment. FedRAMP path documentation included.",
  },
  included: [
    "EO 14409 governance logging and risk documentation coverage",
    "FedRAMP authorization (on roadmap, not yet authorized)",
    "FISMA and NIST SP 800-53 compliant audit trails",
    "State AI law enforcement (Colorado, California, Texas, Illinois)",
    "FOIA-ready artifact generation and public records compliance",
    "StateRAMP alignment for multi-state procurement",
    "Public safety audit trail and evidentiary export",
    "EU AI Act Article 12 high-risk system logging + Article 50 transparency obligations",
    "Constituent communication logging",
    "Priority government regulatory update notifications",
    "1,095-day immutable VLT retention",
  ],
  compliance: {
    heading: "GOVERNMENT COMPLIANCE",
    body:
      "Government AI is a public trust. The EXFCT Government Vertical provides structural compliance for federal, state, and municipal AI systems. Every decision is auditable. Every record is producible. Every citizen is protected.",
  },
  deployment: {
    heading: "DEPLOY GOVERNMENT STRUCTURAL CONTROLS",
    body:
      "Deploy VLT, Record, Clearance (+), and Tribunal with Sovereign single-tenant isolation for federal, state, and municipal AI systems. Review tiers and add-ons on Licensing & Plans.",
    ctaLabel: "LICENSING & PLANS",
  },
  customPolicy: {
    body:
      "Have your own proprietary procurement standards or agency-specific governance frameworks? The Dedicated Substrate tier supports BYOP policy intake. We map your framework into the EXFCT enforcement layer.",
  },
}

export default function GovernmentVerticalPage(): JSX.Element {
  return <EnforcementDossierPage dossier={dossier} />
}
