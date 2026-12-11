import type { Metadata } from "next"
import {
  EnforcementDossierPage,
  type EnforcementDossier,
} from "@/components/marketing"

export const metadata: Metadata = {
  title: "EU Standard Enforcement — RTFCT",
  description:
    "Full structural coverage of the EU AI Act, GDPR, and cross-border alignment.",
}

const dossier: EnforcementDossier = {
  eyebrow: "EU STANDARD",
  title: "EU STANDARD ENFORCEMENT. ARTICLE BY ARTICLE.",
  subtitle:
    "Full structural coverage of the EU AI Act, GDPR, and cross-border alignment.",
  context:
    "The European Union does not regulate AI as a product category. It regulates AI as a risk-based system with specific obligations per use case, per data type, and per deployment context. The EU AI Act is not a checklist. It is a structural governance framework. Non-compliance is not a warning. It is a fine of up to €15M or 3% of global turnover for high-risk system non-compliance (Article 99(4)), and up to €35M or 7% for prohibited practices (Article 99(3)), plus market withdrawal.",
  dates: [
    "NOW: GDPR applies to all AI systems processing personal data of EU residents",
    "AUGUST 2, 2026: EU AI Act Article 50 transparency obligations take effect: chatbot identification, deepfake disclosure, and labeling of AI-generated content. (GPAI model obligations under Articles 53–55 have applied since August 2, 2025.) It does not apply to high-risk systems",
    "Q4 2026: First market surveillance authority enforcement actions with evidentiary requirements",
    "DECEMBER 2, 2027: EU AI Act Annex III high-risk systems enter full enforcement. Article 14 human oversight becomes mandatory. Deferred from August 2, 2026 by the Digital Omnibus on AI, Regulation (EU) 2026/1744",
    "AUGUST 2, 2028: EU AI Act Annex I safety legislation — product-embedded high-risk AI systems enter full enforcement",
    "Conformity assessment body accreditation is ongoing. Notable bodies: TUV SUD, BSI, DEKRA. Accreditation timelines vary by member state",
  ],
  scope:
    "Applies to all organizations placing AI systems on the EU market, putting AI into service in the EU, or using AI outputs that affect EU residents. Includes EU-based entities, non-EU providers serving EU users, and global enterprises with EU data subjects.",
  coverageHeading: "RTFCT EU COVERAGE",
  coverageIntro:
    "How the RTFCT EU Standard meets the requirements structurally, Article by Article.",
  coverageItems: [
    {
      title: "ARTICLE 6 (CLASSIFICATION OF HIGH-RISK AI SYSTEMS)",
      requirement:
        "AI systems used in critical infrastructure, education, employment, law enforcement, and legal contexts must be classified as high-risk and subject to full conformity obligations.",
      solution:
        "Automatic classification tagging at deployment time. Every AI system is tagged with its risk classification based on intended use case and deployment context. Classification metadata is cryptographically sealed and immutable.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ARTICLE 10 (DATA AND DATA GOVERNANCE)",
      requirement:
        "High-risk AI systems must be trained on datasets with appropriate data governance, bias mitigation, and representativeness.",
      solution:
        "Training data provenance logging. Every training dataset is logged with source, bias audit results, and representativeness metrics. Data governance documentation is generated automatically and appended to the system technical file.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ARTICLE 13 (TECHNICAL DOCUMENTATION)",
      requirement:
        "High-risk AI systems must maintain comprehensive technical documentation including system architecture, performance metrics, and risk management.",
      solution:
        "The VLT automatically generates technical documentation from every inference log, system change, and performance metric. The documentation is cryptographically signed and updated in real time. Conformity assessment evidence packs export with one click.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ARTICLE 14 (HUMAN OVERSIGHT)",
      requirement:
        "High-risk AI systems must be designed for effective human oversight. Humans must be able to understand, monitor, and override AI outputs.",
      solution:
        "Human oversight is structurally enforced through mandatory approval gates. Every high-risk AI output is logged with the human reviewer identity, approval timestamp, and override record. The oversight chain is immutable and auditable.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ARTICLE 15 (ACCURACY, ROBUSTNESS, AND CYBERSECURITY)",
      requirement:
        "High-risk AI systems must achieve appropriate accuracy, robustness, and cybersecurity throughout their lifecycle.",
      solution:
        "Continuous performance monitoring and deviation detection. Accuracy and robustness metrics are logged for every inference. Cybersecurity events are captured in the VLT with forensic detail. Performance degradation triggers automatic alert and documentation.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ARTICLES 53–55 (GENERAL-PURPOSE AI MODELS)",
      requirement:
        "General-purpose AI models with systemic risk must maintain systemic risk documentation, security testing records, and incident reporting.",
      solution:
        "The VLT captures every general-purpose AI model invocation with systemic risk metadata, red-team testing results, and security incident logs. Systemic risk documentation is generated automatically and updated continuously.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ARTICLE 50 (TRANSPARENCY FOR INTERACTIVE SYSTEMS AND AI-GENERATED CONTENT)",
      requirement:
        "AI systems interacting with humans must disclose that they are AI. Users must be informed of AI-generated content.",
      solution:
        "Automated transparency disclosure logging. Every AI-generated interaction is logged with the disclosure timestamp, user acknowledgment, and content classification. The transparency record demonstrates compliance with Article 50, which governs chatbot identification, deepfake disclosure, and labeling of AI-generated content.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ARTICLE 71 (POST-MARKET MONITORING)",
      requirement:
        "Providers must establish post-market monitoring systems to collect and review performance data throughout the AI system lifecycle.",
      solution:
        "The VLT is the post-market monitoring system. Every inference, every user complaint, every performance deviation, and every system update is logged continuously. Post-market monitoring reports are generated automatically in regulator-ready format.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "ARTICLE 85 (REMEDIES AND PENALTIES)",
      requirement:
        "Non-compliant AI systems are subject to market withdrawal and fines of up to €15M or 3% of global turnover (Article 99(4)), and up to €35M or 7% for prohibited practices (Article 99(3)). Evidence of compliance must be defensible.",
      solution:
        "The complete evidentiary chain in the VLT provides defensible proof of compliance. Every system change, every training update, every inference, and every human oversight record is cryptographically sealed. The compliance record is court- and regulator-ready.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "GDPR ALIGNMENT (ARTICLES 5, 13, 14, 15, 22, 35)",
      requirement:
        "AI systems processing personal data must comply with data protection principles, transparency obligations, data subject rights, and DPIA requirements.",
      solution:
        "The VLT logs every personal data processing operation with purpose limitation, data minimization, and retention period metadata. Data subject access requests are fulfilled automatically from the VLT. DPIA documentation is generated from the system risk profile and inference logs.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
  ],
  features: [
    {
      title: "Article-by-Article Compliance Mapping",
      description:
        "Every EU AI Act Article is mapped to a specific VLT structural feature. No gaps.",
    },
    {
      title: "Conformity Assessment Evidence Export",
      description:
        "One-click generation of technical documentation, risk management files, and post-market monitoring reports for notified bodies.",
    },
    {
      title: "Multi-Lingual Transparency Disclosure",
      description:
        "Automated generation of Article 50 disclosures that are clear and accessible to the people interacting with AI systems. Multi-language disclosure is a product capability, not a statutory requirement.",
    },
    {
      title: "Market Surveillance Evidence",
      description:
        "Automated production of evidence packages for market surveillance authorities.",
    },
    {
      title: "Cross-Border Alignment",
      description:
        "Automatic handling of dual EU and US jurisdiction requirements for global enterprises.",
    },
  ],
  pricing: {
    label: "EU STANDARD",
    note:
      "12-month minimum commitment. Conformity assessment evidence export included.",
  },
  included: [
    "Article 6 automatic classification tagging",
    "Article 10 training data governance and provenance logging",
    "Article 13 technical documentation auto-generation",
    "Article 14 human oversight enforcement and logging",
    "Article 15 accuracy, robustness, and cybersecurity monitoring",
    "Article 12 automatic logging for high-risk systems (6-month minimum retention under Articles 19 and 26(6))",
    "Article 50 transparency disclosure automation (interactive systems and AI-generated content)",
    "Articles 53–55 general-purpose AI model obligations logging",
    "Article 71 post-market monitoring and reporting",
    "Article 85 defensible compliance evidence",
    "GDPR Articles 5, 13, 14, 15, 22, 35 alignment",
    "Multi-lingual transparency disclosure",
    "Market surveillance evidence package generation",
    "Cross-border EU and US coverage",
    "Priority EU regulatory update notifications",
    "1,095-day VLT retention — exceeding the EU AI Act's six-month minimum (Articles 19 and 26(6))",
  ],
  compliance: {
    heading: "EU COMPLIANCE",
    body:
      "The EU AI Act is not a future problem. August 2026 enforcement is a reality for transparency obligations. December 2027 brings high-risk enforcement. The RTFCT EU Standard supports structural, Article-by-Article compliance. Every system is classified. Every inference is documented. Every human oversight record is preserved. The evidence your conformity assessment needs is ready before the auditor arrives.",
  },
  vanguard: {
    heading: "THE EU VANGUARD COHORT",
    body:
      "Be among the first 20 organizations to deploy EU structural compliance. Vanguard members receive a discount against the record tier, priority regulatory updates, and direct implementation support.",
    ctaLabel: "JOIN THE EU VANGUARD",
  },
  customPolicy: {
    body:
      "Have your own proprietary compliance framework or internal governance policies? The Dedicated Substrate tier supports BYOP policy intake. We map your framework into the RTFCT enforcement layer.",
  },
}

export default function EuCoveragePage(): JSX.Element {
  return <EnforcementDossierPage dossier={dossier} />
}
