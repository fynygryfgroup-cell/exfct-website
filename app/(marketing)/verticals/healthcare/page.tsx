import type { Metadata } from "next"
import {
  EnforcementDossierPage,
  type EnforcementDossier,
} from "@/components/marketing"

export const metadata: Metadata = {
  title: "Healthcare Enforcement — RTFCT Verticals",
  description:
    "HIPAA coverage for clinical AI, administrative systems, and patient-facing tools.",
}

const dossier: EnforcementDossier = {
  eyebrow: "VERTICAL ENFORCEMENT · HEALTHCARE",
  title: "HEALTHCARE ENFORCEMENT. STRUCTURALLY ENFORCED.",
  subtitle:
    "HIPAA coverage for clinical AI, administrative systems, and patient-facing tools.",
  context:
    "Healthcare AI is not a speculative market. It is a regulated medical device, a clinical decision support tool, and a patient communication platform all at once. Every AI system that touches Protected Health Information is subject to HIPAA. Every breach is a reportable event. Every fine is measured in millions. The average HIPAA settlement for AI-related incidents is $1.9 million and rising.",
  dates: [
    "NOW: HIPAA Security Rule and Privacy Rule apply to all AI systems processing PHI",
    "NOW: HITECH Act breach notification requirements are active for AI-related incidents",
    "AUGUST 2, 2026: EU AI Act Article 50 applies to healthcare AI chatbots and patient-facing tools",
    "Q4 2026: First OCR audits targeting AI-specific risk assessments",
    "JAN 1, 2027: Colorado SB 26-189 ADMT requirements apply to healthcare AI decision-making",
    "2027: FDA AI/ML software-as-a-medical-device guidance becomes enforceable standard",
  ],
  scope:
    "Applies to all healthcare providers, health plans, healthcare clearinghouses, business associates, clinical AI vendors, and telehealth platforms using AI for diagnosis, treatment, administration, or patient communication.",
  coverageHeading: "RTFCT HEALTHCARE COVERAGE",
  coverageIntro:
    "How the RTFCT Healthcare Vertical meets the requirements structurally.",
  coverageItems: [
    {
      title: "HIPAA SECURITY RULE (45 CFR 164.312)",
      requirement:
        "AI systems must implement administrative, physical, and technical safeguards for electronic PHI. Access must be audited. Integrity must be verified.",
      solution:
        "Every AI inference request and response is cryptographically signed with SHA3-256 at the network edge. Access logs are immutable and append-only. No administrative overrides. The 1,095-day retention exceeds the maximum audit requirement.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "HIPAA PRIVACY RULE (45 CFR 164.530)",
      requirement:
        "AI systems must minimize PHI use and disclosure. Minimum necessary standard applies to all AI training and inference.",
      solution:
        "PHI detection and automatic redaction at inference time. The system scrubs patient identifiers from all AI responses before delivery. Training data access is restricted to the specific minimum necessary dataset per inference context.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "HITECH ACT (BREACH NOTIFICATION)",
      requirement:
        "Breaches of unsecured PHI affecting 500 or more individuals must be reported to HHS, media, and affected individuals within 60 days.",
      solution:
        "Automated breach detection and notification workflow. The system monitors for unauthorized PHI access patterns. If a breach threshold is detected, the notification package is generated automatically with the full evidentiary chain and affected individual list.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "COLORADO SB 26-189 (HEALTHCARE ADMT)",
      requirement:
        "Healthcare AI systems must provide pre-use notices, adverse-outcome explanations, and human review rights.",
      solution:
        "Pre-use notice generation is automatic for all patient-facing AI. Adverse-outcome explanations are generated from the inference log. Human review rights are enforced through mandatory approval gates before clinical AI outputs are delivered.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "FDA AI/ML GUIDANCE (SOFTWARE AS MEDICAL DEVICE)",
      requirement:
        "Clinical AI systems must maintain post-market monitoring records, algorithm change logs, and performance validation data.",
      solution:
        "The VLT captures every algorithm version, every inference, and every performance metric. Post-market monitoring logs are generated automatically. Algorithm change documentation is cryptographically sealed and tamper-proof.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "EU AI ACT ARTICLE 50 (HEALTHCARE AI SYSTEMS)",
      requirement:
        "High-risk AI systems including clinical decision support must maintain logs, ensure human oversight, and provide transparency.",
      solution:
        "The VLT captures every clinical AI inference with full technical documentation, human oversight attestation, and transparency metadata. The evidentiary chain satisfies Article 50 logging requirements for high-risk AI systems.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
  ],
  features: [
    {
      title: "PHI Detection and Redaction",
      description:
        "Automatic identification and removal of patient identifiers from AI responses at inference time. Not post-hoc. At the moment of generation.",
    },
    {
      title: "Business Associate Agreement Ready",
      description:
        "Standard BAA templates and vendor compliance packages included.",
    },
    {
      title: "Patient Identifier Scrubbing",
      description:
        "Training data and inference contexts are isolated. No cross-patient data leakage.",
    },
    {
      title: "Breach Notification Automation",
      description:
        "60-day notification packages generated automatically with full evidentiary support.",
    },
    {
      title: "Clinical Audit Trail",
      description:
        "Every AI-assisted diagnosis, treatment recommendation, and patient communication is logged with clinician identity, timestamp, and cryptographic hash.",
    },
  ],
  pricing: {
    label: "HEALTHCARE VERTICAL",
    base: "$5,000 / month base",
    perSystem: "+ $800 / month per AI system",
    note:
      "12-month minimum commitment. BAA templates and breach notification tooling included.",
  },
  included: [
    "Full HIPAA Security Rule and Privacy Rule coverage",
    "HITECH Act breach notification automation",
    "Colorado SB 26-189 ADMT compliance",
    "FDA AI/ML post-market monitoring log generation",
    "PHI detection and automatic redaction at inference time",
    "Patient identifier scrubbing from inference contexts",
    "Business Associate Agreement templates",
    "Clinical audit trail and evidentiary export",
    "EU AI Act Article 50 high-risk system logging",
    "Breach notification workflow automation",
    "Priority healthcare regulatory update notifications",
    "1,095-day immutable VLT retention",
  ],
  compliance: {
    heading: "HEALTHCARE COMPLIANCE",
    body:
      "Healthcare AI is not a pilot program. It is a regulated clinical tool. The RTFCT Healthcare Vertical provides structural HIPAA coverage, PHI protection, and breach notification readiness. Every patient interaction is protected. Every inference is logged.",
  },
  vanguard: {
    heading: "THE HEALTHCARE VANGUARD COHORT",
    body:
      "Be among the first 20 healthcare organizations to deploy structural compliance. Vanguard members receive discounted base pricing ($4,000 / month), priority regulatory updates, and direct implementation support.",
    ctaLabel: "JOIN THE HEALTHCARE VANGUARD",
  },
  customPolicy: {
    body:
      "Have your own proprietary clinical protocols or institutional privacy policies? The Dedicated Substrate tier supports BYOP policy intake. We map your framework into the RTFCT enforcement layer.",
  },
}

export default function HealthcareVerticalPage(): JSX.Element {
  return <EnforcementDossierPage dossier={dossier} />
}
