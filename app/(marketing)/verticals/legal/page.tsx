import type { Metadata } from "next"
import {
  EnforcementDossierPage,
  type EnforcementDossier,
} from "@/components/marketing"

export const metadata: Metadata = {
  title: "Legal Enforcement — RTFCT Verticals",
  description:
    "Governance for law firms, legal departments, and discovery teams.",
}

const dossier: EnforcementDossier = {
  eyebrow: "VERTICAL ENFORCEMENT · LEGAL",
  title: "LEGAL ENFORCEMENT. STRUCTURALLY ENFORCED.",
  subtitle:
    "Governance for law firms, legal departments, and discovery teams.",
  context:
    "The legal profession is the original regulated industry. Every AI-assisted research tool, contract analyzer, and client communication platform is subject to strict confidentiality, conflict, and evidentiary rules. A single violation of attorney-client privilege or an undetected conflict of interest is not a fine. It is disbarment, malpractice exposure, and the destruction of client trust.",
  dates: [
    "NOW: ABA Model Rules 1.6 and 1.7 apply to all AI-assisted legal work",
    "NOW: State bar AI ethics opinions are active in California, New York, Texas, and Florida",
    "NOW: Texas TRAIGA requires disclosure of AI use in legal proceedings",
    "CONTINUOUS: FRCP 34 and eDiscovery standards apply to all AI-generated documents",
    "AUGUST 2, 2026: EU AI Act Article 50 applies to legal AI chatbots and client-facing tools",
    "Q4 2026: First malpractice carriers requiring AI evidentiary records",
  ],
  scope:
    "Applies to all law firms, in-house legal departments, legal tech vendors, alternative legal service providers, and court systems using AI for research, drafting, discovery, review, or client communication.",
  coverageHeading: "RTFCT LEGAL COVERAGE",
  coverageIntro:
    "How the RTFCT Legal Vertical meets the requirements structurally.",
  coverageItems: [
    {
      title: "ABA MODEL RULES 1.6 (CONFIDENTIALITY)",
      requirement:
        "Attorneys must protect client confidences. AI systems must not train on, retain, or expose client matter data.",
      solution:
        "Client matter isolation via sub-vault architecture. Each matter is cryptographically separated. No cross-contamination between client data sets. AI inference requests are scoped to the specific matter vault with SHA3-256 signing.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ABA MODEL RULES 1.7 (CONFLICT OF INTEREST)",
      requirement:
        "Attorneys must identify and avoid conflicts. AI systems must not create conflicts through data leakage or cross-matter analysis.",
      solution:
        "Automated conflict detection at inference time. The system checks all AI-generated work product against the firm's conflict database before delivery. Cross-matter access attempts are detected, logged, and flagged at the vault level.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "TEXAS TRAIGA (SB 1971) AND STATE DISCLOSURE RULES",
      requirement:
        "Disclosure of AI use in legal proceedings. AI-generated content must be identified and authenticated.",
      solution:
        "Every AI-generated document is automatically tagged with an EVD artifact number, cryptographic hash, and disclosure watermark. Court-ready evidentiary packages include the full inference chain and human-review gate log.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "EDISCOVERY STANDARDS (FRCP 34)",
      requirement:
        "AI-generated documents must be producible, searchable, and authenticable under federal discovery rules.",
      solution:
        "All AI interactions are logged in the VLT with FRE 901/902-compatible authentication hashes. Legal hold automation preserves the full evidentiary chain without manual intervention. The 1,095-day retention exceeds the maximum litigation hold period.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "STATE BAR AI ETHICS OPINIONS",
      requirement:
        "State bars are issuing AI-specific ethics opinions requiring human oversight, accuracy verification, and client notification.",
      solution:
        "Human-in-the-loop enforcement flags. Every AI-generated legal work product is marked for attorney review before client delivery. Client notification logs are generated automatically and vaulted.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "EU AI ACT ARTICLE 50 (LEGAL AI SYSTEMS)",
      requirement:
        "High-risk AI systems including legal decision support must maintain logs, ensure human oversight, and provide transparency.",
      solution:
        "The VLT captures every legal AI inference with full technical documentation, human oversight attestation, and transparency metadata. The evidentiary chain satisfies Article 50 logging requirements for high-risk AI systems.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
  ],
  features: [
    {
      title: "Legal Hold Automation",
      description:
        "Trigger preservation orders across all AI-generated artifacts with one command. The hold propagates to every inference log, document, and communication in the matter vault.",
    },
    {
      title: "Court-Ready Evidentiary Packages",
      description:
        "Structured PDF exports with Chain of Custody, HMAC-SHA256 attestation, and authentication certificates compliant with FRE 901/902.",
    },
    {
      title: "Sub-Vault Architecture",
      description:
        "Each client matter is a separate cryptographic vault. No shared inference contexts. No data leakage between matters.",
    },
    {
      title: "Attorney Review Gates",
      description:
        "Configurable approval workflows before AI content reaches clients. Every approval is logged with identity and timestamp.",
    },
    {
      title: "Bar Complaint Defense",
      description:
        "Complete inference logs prove good-faith compliance and human oversight.",
    },
  ],
  pricing: {
    label: "LEGAL VERTICAL",
    base: "$5,500 / month base",
    perSystem: "+ $900 / month per AI system",
    note: "12-month minimum commitment. Legal hold tooling included.",
  },
  included: [
    "Full ABA Model Rules coverage (1.6, 1.7, 1.1, 5.3)",
    "Texas TRAIGA compliance and disclosure automation",
    "State bar ethics opinion alignment",
    "Client matter isolation and sub-vault architecture",
    "Conflict detection at inference time",
    "Court-ready evidentiary export (FRE 901/902 compatible)",
    "Legal hold automation",
    "Attorney review gates and human-in-the-loop logging",
    "EU AI Act Article 50 high-risk system logging",
    "Priority legal regulatory update notifications",
    "1,095-day immutable VLT retention",
  ],
  compliance: {
    heading: "LEGAL COMPLIANCE",
    body:
      "The legal profession cannot afford aspirational governance. The RTFCT Legal Vertical provides structural compliance for attorney-client privilege, conflict management, and court-ready evidence. Every interaction is cryptographically sealed. Every document is defensible.",
  },
  vanguard: {
    heading: "THE LEGAL VANGUARD COHORT",
    body:
      "Be among the first 20 law firms to deploy structural legal compliance. Vanguard members receive discounted base pricing ($4,500 / month), priority regulatory updates, and direct implementation support.",
    ctaLabel: "JOIN THE LEGAL VANGUARD",
  },
  callouts: [
    {
      heading: "WHITE LABEL FOR LAW FIRMS",
      body: [
        "Law firms are not just clients. They are channel partners.",
        "White-labeling is available to Sovereign Vault licensees ($249,000 / year) as an add-on priced at $200,000 / year per sub-client instance. Resell RTFCT compliance as a managed evidentiary service under your firm's brand. Your clients see your logo. They see your domain. They see your legal disclaimers. The infrastructure is invisible. Your authority is absolute.",
      ],
      cta: {
        label: "EXPLORE SOVEREIGN VAULT",
        href: "/licensing",
      },
    },
  ],
  customPolicy: {
    body:
      "Have your own proprietary compliance framework or practice-specific rules? The Dedicated Substrate tier supports BYOP policy intake. We map your framework into the RTFCT enforcement layer.",
  },
}

export default function LegalVerticalPage(): JSX.Element {
  return <EnforcementDossierPage dossier={dossier} />
}
