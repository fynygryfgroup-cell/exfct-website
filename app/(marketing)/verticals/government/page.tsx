import type { Metadata } from "next"
import {
  EnforcementDossierPage,
  type EnforcementDossier,
} from "@/components/marketing"

export const metadata: Metadata = {
  title: "Government Enforcement — RTFCT Verticals",
  description:
    "FedRAMP path, EO 14110, and public-sector AI governance.",
}

const dossier: EnforcementDossier = {
  eyebrow: "VERTICAL ENFORCEMENT · GOVERNMENT",
  title: "GOVERNMENT ENFORCEMENT. STRUCTURALLY ENFORCED.",
  subtitle: "FedRAMP path, EO 14110, and public-sector AI governance.",
  context:
    "Government AI is not a procurement preference. It is a national security and public trust issue. Every federal agency AI system must meet FedRAMP authorization. Every state agency must comply with a patchwork of procurement standards, ADMT laws, and executive orders. The penalty for failure is not a fine. It is contract termination, loss of authorization, and public scandal.",
  dates: [
    "NOW: EO 14110 requires federal agencies to implement AI governance and risk management",
    "NOW: State AI procurement laws are active in Colorado, California, Texas, and Illinois",
    "AUGUST 2, 2026: EU AI Act Article 50 applies to government AI chatbots and public-facing tools",
    "JAN 1, 2027: Colorado SB 26-189 applies to government AI decision-making",
    "Q1 2027: FedRAMP authorization path for AI systems becomes mandatory for new federal contracts",
    "2027: StateRAMP adoption requirements for state-level AI procurement",
  ],
  scope:
    "Applies to all federal agencies, state agencies, municipal governments, public universities, law enforcement, public health departments, and government contractors using AI for constituent services, permitting, public safety, administration, or decision-making.",
  coverageHeading: "RTFCT GOVERNMENT COVERAGE",
  coverageIntro:
    "How the RTFCT Government Vertical meets the requirements structurally.",
  coverageItems: [
    {
      title: "EO 14110 (FEDERAL AI GOVERNANCE)",
      requirement:
        "Federal agencies must implement AI governance frameworks, risk assessments, and safety testing for AI systems.",
      solution:
        "The VLT provides complete AI governance logging with automated risk assessment documentation. Every AI system is logged with its governance framework, risk profile, and safety test results. NIST AI RMF alignment is built into the evidentiary structure.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "FEDRAMP (AUTHORIZATION PATH)",
      requirement:
        "Federal AI systems must meet FedRAMP Moderate or High authorization. Continuous monitoring is mandatory.",
      solution:
        "FedRAMP-ready infrastructure path. The VLT provides continuous monitoring logs with immutable audit trails. Every access, every change, and every inference is logged. Authorization documentation packages are generated in FedRAMP-compliant format.",
      coverage: "FULL STRUCTURAL COVERAGE (FEDRAMP PATH IN PROGRESS)",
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
        "Jurisdiction-specific enforcement for Colorado SB 24-205, California AB 2013, Texas TRAIGA, and Illinois AI Video Interview Act. Every AI-generated constituent communication, permit decision, and administrative action is logged with state-specific evidentiary requirements.",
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
      title: "EU AI ACT ARTICLE 50 (GOVERNMENT AI SYSTEMS)",
      requirement:
        "High-risk AI systems used by public authorities must maintain logs, ensure human oversight, and provide transparency.",
      solution:
        "The VLT captures every government AI inference with full technical documentation, human oversight attestation, and transparency metadata. The evidentiary chain satisfies Article 50 logging requirements for high-risk AI systems.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
  ],
  features: [
    {
      title: "FedRAMP-Ready Path",
      description:
        "Infrastructure aligned with FedRAMP Moderate and High controls. Authorization documentation packages included.",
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
    base: "$5,000 / month base",
    perSystem: "+ $800 / month per AI system",
    note:
      "12-month minimum commitment. FedRAMP path documentation included.",
  },
  included: [
    "EO 14110 AI governance and risk management coverage",
    "FedRAMP-ready infrastructure path (authorization in progress)",
    "FISMA and NIST SP 800-53 compliant audit trails",
    "State AI law enforcement (Colorado, California, Texas, Illinois)",
    "FOIA-ready artifact generation and public records compliance",
    "StateRAMP alignment for multi-state procurement",
    "Public safety audit trail and evidentiary export",
    "EU AI Act Article 50 high-risk system logging",
    "Constituent communication logging",
    "Priority government regulatory update notifications",
    "1,095-day immutable VLT retention",
  ],
  compliance: {
    heading: "GOVERNMENT COMPLIANCE",
    body:
      "Government AI is a public trust. The RTFCT Government Vertical provides structural compliance for federal, state, and municipal AI systems. Every decision is auditable. Every record is producible. Every citizen is protected.",
  },
  vanguard: {
    heading: "THE GOVERNMENT VANGUARD COHORT",
    body:
      "Be among the first 20 government agencies to deploy structural compliance. Vanguard members receive discounted base pricing ($4,000 / month), priority regulatory updates, and direct implementation support.",
    ctaLabel: "JOIN THE GOVERNMENT VANGUARD",
  },
  customPolicy: {
    body:
      "Have your own proprietary procurement standards or agency-specific governance frameworks? The Dedicated Substrate tier supports BYOP policy intake. We map your framework into the RTFCT enforcement layer.",
  },
}

export default function GovernmentVerticalPage(): JSX.Element {
  return <EnforcementDossierPage dossier={dossier} />
}
