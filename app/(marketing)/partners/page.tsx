import type { Metadata } from "next"
import Link from "next/link"
import { Row, SubSection } from "@/components/templates"
import { PartnerApplicationForm } from "@/components/partners/PartnerApplicationForm"

export const metadata: Metadata = {
  title: "Partners — EXFCT",
  description:
    "Referral & Co-Sell Partners and Authorized Resellers extend EXFCT evidentiary AI governance to regulated enterprises.",
}

const PORTAL_LOGIN = "https://portal.exfct.com/account/login"

const TRACKS = [
  {
    name: "TRACK 1 — REFERRAL & CO-SELL PARTNERS",
    builtFor: "Advisory firms, legal counsel, independent auditors, and technology consultants.",
    how: "Introduce qualified enterprise organizations to EXFCT and collaborate with Civitas Group solutions engineers through closing. Civitas contracts, bills, and supports the client directly while you earn recurring origination credit.",
  },
  {
    name: "TRACK 2 — AUTHORIZED RESELLERS & MANAGED COMPLIANCE PROVIDERS",
    builtFor: "Systems integrators, managed security providers, and compliance consultancies delivering full-lifecycle governance.",
    how: "Bundle EXFCT Record, Clearance (+), and Tribunal into your managed service offerings. Provision isolated client environments, own the client relationship and front-line support, and scale your wholesale margin tier as your active client portfolio grows.",
  },
]

const PROTECTIONS = [
  {
    name: "ISOLATED CLIENT TENANTS",
    text: "Every client runs as its own logically isolated tenant with its own vault bucket, gateway key, and cryptographic signing chain. No shared capacity pools and no cross-client data exposure.",
  },
  {
    name: "LIVE STATUTORY VERIFICATION",
    text: "Client deployments automatically verify AI outputs against the Regulation Registry across U.S. federal, state, EU, and UK frameworks, generating verifiable audit receipts.",
  },
  {
    name: "DEAL REGISTRATION & PORTFOLIO PROTECTION",
    text: "Formal deal registration protects your pipeline, and structured client-graduation rules preserve your recurring economics even when a client scales into a dedicated Sovereign deployment.",
  },
  {
    name: "CO-BRANDED PARTNER PORTAL",
    status: "COMING SOON",
    text: "Manage client provisioning, metering visibility, and brand-approved sales enablement collateral from a centralized partner workspace.",
  },
]

const STEPS = [
  {
    name: "SUBMIT PARTNER APPLICATION",
    text: "Register your organization, primary practice vertical, and target client profile through the Civitas Group partner intake below.",
  },
  {
    name: "EXECUTE PARTNER AGREEMENT & SCHEDULE A",
    text: "Review and sign the non-exclusive EXFCT Channel & Reseller Partner Agreement and access the confidential Partner Pricing Schedule.",
  },
  {
    name: "PROVISION & LAUNCH",
    text: "Receive credentials to portal.exfct.com, register your first opportunity, and deploy isolated client environments.",
  },
]

const H3 = "text-[13px] font-medium uppercase tracking-[0.16em] text-white"

export default function PartnersPage(): JSX.Element {
  return (
    <SubSection
      eyebrow="EXFCT PARTNER ECOSYSTEM"
      title="EXTEND EVIDENTIARY AI GOVERNANCE TO YOUR CLIENTS"
      tagline="Referral & Co-Sell · Authorized Resellers"
    >
      <Row label="WHY PARTNER">
        <p>
          Partner with Civitas Group, LLC to deliver immutable auditability, real-time statutory boundary enforcement,
          and autonomous agent controls across regulated enterprises.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <a href="#apply" className="prague-btn inline-flex">
            APPLY FOR PARTNER ACCESS
          </a>
          <a href={PORTAL_LOGIN} className="prague-btn inline-flex">
            PARTNER PORTAL LOGIN
          </a>
        </div>
      </Row>

      <Row label="TWO WAYS TO PARTNER">
        {TRACKS.map((t) => (
          <div key={t.name} className="space-y-2 pb-4">
            <h3 className={H3}>{t.name}</h3>
            <p>
              <span className="text-white">Built for:</span> {t.builtFor}
            </p>
            <p>
              <span className="text-white">How it works:</span> {t.how}
            </p>
          </div>
        ))}
      </Row>

      <Row label="PARTNER INFRASTRUCTURE & PROTECTIONS">
        {PROTECTIONS.map((p) => (
          <div key={p.name} className="space-y-2 pb-4">
            <h3 className={H3}>
              {p.name}
              {p.status ? (
                <span className="ml-3 inline-block px-2 py-0.5 text-[10px] tracking-[0.18em]" style={{ border: "1px solid #CC5500" }}>
                  {p.status}
                </span>
              ) : null}
            </h3>
            <p>{p.text}</p>
          </div>
        ))}
      </Row>

      <Row label="ONBOARDING IN 3 STEPS">
        <ol className="space-y-4">
          {STEPS.map((s, i) => (
            <li key={s.name} className="space-y-1">
              <h3 className={H3}>
                {i + 1}. {s.name}
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p>
          Terms:{" "}
          <Link href="/legal/partner-agreement" className="text-white underline underline-offset-4">
            EXFCT Channel &amp; Reseller Partner Agreement
          </Link>
          . The Partner Pricing Schedule (Schedule A) is confidential and shared once your application is approved.
        </p>
      </Row>

      <Row label="APPLY">
        <div id="apply">
          <PartnerApplicationForm />
        </div>
      </Row>

      <Row label="OPERATOR">
        <p>Operated by CIVITAS GROUP LLC d/b/a EXFCT · 1501 Tulane Street, Houston, TX 77008.</p>
        <p>© 2026 CIVITAS GROUP LLC d/b/a EXFCT. Licensed from FYNYGRYF GROUP LLC. All Rights Reserved.</p>
      </Row>
    </SubSection>
  )
}
