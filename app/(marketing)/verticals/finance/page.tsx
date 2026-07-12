import type { Metadata } from "next"
import {
  EnforcementDossierPage,
  type EnforcementDossier,
} from "@/components/marketing"

export const metadata: Metadata = {
  title: "Finance Enforcement — RTFCT Verticals",
  description:
    "SEC, FINRA, DORA, and MiFID II compliance for trading, advisory, and communication AI.",
}

const dossier: EnforcementDossier = {
  eyebrow: "VERTICAL ENFORCEMENT · FINANCE",
  title: "FINANCE ENFORCEMENT. STRUCTURALLY ENFORCED.",
  subtitle:
    "SEC, FINRA, DORA, and MiFID II compliance for trading, advisory, and communication AI.",
  context:
    "Financial AI is the most aggressively supervised technology in the world. A trading algorithm that generates market manipulation. An advisory chatbot that provides unregistered investment advice. A communications AI that mishandles material non-public information. Each is not a compliance gap. It is a securities violation with an average fine of $2.4 million and potential criminal referral.",
  dates: [
    "NOW: SEC Investment Advisers Act record-keeping applies to AI-generated advice",
    "NOW: FINRA Rule 4511 applies to AI-generated books and records",
    "AUGUST 2, 2026: EU AI Act Article 50 applies to financial AI chatbots and client-facing tools",
    "JAN 1, 2027: DORA operational resilience requirements become enforceable for EU financial firms",
    "Q1 2027: SEC AI-specific examination priorities for broker-dealers and advisers",
    "2027: MiFID II algorithmic trading reporting requirements expand to AI-generated orders",
  ],
  scope:
    "Applies to all broker-dealers, investment advisers, banks, hedge funds, private equity firms, fintechs, insurance carriers, and trading platforms using AI for trading, advice, risk analysis, communication, or compliance.",
  coverageHeading: "RTFCT FINANCE COVERAGE",
  coverageIntro:
    "How the RTFCT Finance Vertical meets the requirements structurally.",
  coverageItems: [
    {
      title:
        "SEC INVESTMENT ADVISERS ACT (RECORD-KEEPING AND FIDUCIARY DUTY)",
      requirement:
        "Advisers must maintain accurate books and records. AI-generated advice must be documented, retrievable, and defensible.",
      solution:
        "Every AI-generated recommendation is logged in the VLT with the full input context, model version, and output. The record is cryptographically signed and immutable. Regulatory examination packages are generated with one click.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "FINRA RULE 4511 (BOOKS AND RECORDS)",
      requirement:
        "Broker-dealers must preserve all business communications and records. AI-generated communications are business records.",
      solution:
        "All AI-generated client communications, trade recommendations, and risk disclosures are captured in the VLT. The evidentiary chain includes timestamp, user identity, model version, and cryptographic hash. WORM-compliant archive structure.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "DORA (EU DIGITAL OPERATIONAL RESILIENCE ACT)",
      requirement:
        "Financial firms must ensure operational resilience of ICT systems, including AI. Incident reporting and business continuity are mandatory.",
      solution:
        "The VLT provides continuous operational logging with real-time incident detection. AI system outages, policy violations, and anomalous behaviors are flagged and logged automatically. Incident reports are generated in DORA-compliant format.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "MiFID II (ALGORITHMIC TRADING AND REPORTING)",
      requirement:
        "Algorithmic trading systems must maintain detailed records of trading algorithms, parameters, and execution logs.",
      solution:
        "Every AI-generated trading decision is logged with the algorithm version, input data, decision parameters, and execution outcome. The log is immutable and regulator-ready. MiFID II reporting packages are generated automatically.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "MARKET ABUSE AND MNPI PROTECTION",
      requirement:
        "AI systems must not generate market manipulation, insider trading, or material non-public information leakage.",
      solution:
        "Market abuse detection at inference time. The system checks AI-generated trading content and communications against known market manipulation patterns and MNPI databases. Violations are detected, logged, and flagged for compliance review. Evidence is preserved for enforcement.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "EU AI ACT ARTICLE 50 (FINANCIAL AI SYSTEMS)",
      requirement:
        "High-risk AI systems including credit scoring and insurance pricing must maintain logs, ensure human oversight, and provide transparency.",
      solution:
        "The VLT captures every financial AI inference with full technical documentation, human oversight attestation, and transparency metadata. The evidentiary chain satisfies Article 50 logging requirements for high-risk AI systems.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
  ],
  features: [
    {
      title: "Trade Surveillance Integration",
      description:
        "AI-generated orders and communications are automatically checked against surveillance databases.",
    },
    {
      title: "Regulatory Reporting Automation",
      description:
        "SEC, FINRA, and DORA reports are generated in regulator-ready format with cryptographic attestation.",
    },
    {
      title: "MNPI Handling Protocols",
      description:
        "Material non-public information is flagged in AI inputs and outputs. Access is restricted to authorized personnel.",
    },
    {
      title: "Cross-Border Coverage",
      description:
        "Automatic handling of EU and US dual-jurisdiction requirements for global financial firms.",
    },
    {
      title: "Priority Regulatory Updates",
      description:
        "Dedicated pipeline for SEC, FINRA, DORA, and MiFID II rule changes.",
    },
  ],
  pricing: {
    label: "FINANCE VERTICAL",
    base: "$6,000 / month base",
    perSystem: "+ $1,000 / month per AI system",
    note:
      "12-month minimum commitment. Regulatory reporting automation included.",
  },
  included: [
    "Full SEC Investment Advisers Act record-keeping coverage",
    "FINRA Rule 4511 books and records compliance",
    "DORA operational resilience and incident reporting",
    "MiFID II algorithmic trading log generation",
    "Market abuse detection at inference time",
    "MNPI protection and handling protocols",
    "Trade surveillance integration",
    "Regulatory reporting automation (SEC, FINRA, DORA, MiFID II)",
    "Cross-border EU and US coverage",
    "EU AI Act Article 50 high-risk system logging",
    "Priority financial regulatory update notifications",
    "1,095-day immutable VLT retention",
  ],
  compliance: {
    heading: "FINANCE COMPLIANCE",
    body:
      "Financial AI is not a trading advantage. It is a regulated activity. The RTFCT Finance Vertical provides structural compliance for trading, advisory, and communications AI. Every trade is logged. Every recommendation is defensible. Every report is regulator-ready.",
  },
  vanguard: {
    heading: "THE FINANCE VANGUARD COHORT",
    body:
      "Be among the first 20 financial firms to deploy structural compliance. Vanguard members receive discounted base pricing ($5,000 / month), priority regulatory updates, and direct implementation support.",
    ctaLabel: "JOIN THE FINANCE VANGUARD",
  },
  customPolicy: {
    body:
      "Have your own proprietary trading compliance framework or firm-specific risk policies? The Dedicated Substrate tier supports BYOP policy intake. We map your framework into the RTFCT enforcement layer.",
  },
}

export default function FinanceVerticalPage(): JSX.Element {
  return <EnforcementDossierPage dossier={dossier} />
}
