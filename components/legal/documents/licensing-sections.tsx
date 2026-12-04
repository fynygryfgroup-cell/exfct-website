import Link from "next/link"
import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function LicensingSections(props: { primitives: LegalPrimitives }): JSX.Element {
  const {
    DocTitle,
    LastUpdatedLine,
    RadicalWrap,
    RadicalH2,
    LeadH2,
    SectionH2,
    ItalicLead,
    PlainEm,
    DocP,
    Strong,
    Hr,
    linkClass,
  } = props.primitives

  return (
    <>
      <header className="space-y-4">
        <DocTitle>White-Label Licensing</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted white-label partners, your executed EXFCT White-Label Partner Agreement and
          Partner Order Form control.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide explains how law firms, consultancies, MSSPs, and systems integrators white-label VLT, Record,
          Clearance, and Tribunal under the Lift As We Climb partner program.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. ONE UNIFIED TIER VOCABULARY:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Your downstream clients sit on the exact same five tiers as direct
              clients (Emergent, Practice, Firm, Enterprise, and Sovereign)—zero translation friction and no capacity
              pools to manage.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. FLAT WHOLESALE + PREPAID DRAWDOWN OPTIONS:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Standard Partners pay an annual platform fee plus a flat wholesale
              discount per client; Founding and Global Partners commit to an annual prepaid wholesale drawdown ledger
              with deeper discounts and dedicated sovereign nodes.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. INDEPENDENT CUSTODIAN CREDIBILITY:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Your brand leads the portal, domain, and reports, while CIVITAS GROUP
              LLC operates the sovereign VLT ledger behind the canonical &quot;Powered by EXFCT&quot; attribution lock.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <DocP>
          The white-label program is one partner model with one rule: every client you provision is billed or debited at
          a flat wholesale discount off the direct list price for its matching tier. A partner maintains the governing
          parent portal, while each client receives an isolated Sub-Tenant Environment with dedicated KMS encryption
          keys and independent VLT sealing.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>MASTER GOVERNANCE VIEW</SectionH2>
        <LeadH2>One governing portal. Isolated client records.</LeadH2>
        <ItalicLead>Illustrative mockup — sample data, not live client vaults.</ItalicLead>

        <div className="space-y-4 border border-prague-slate/40 p-5">
          <div className="space-y-1 border-b border-prague-slate/40 pb-4">
            <DocP>
              <Strong>PARENT PORTAL</Strong>
            </DocP>
            <DocP>
              <Strong>Hartwell Legal Group</Strong>
            </DocP>
            <DocP>White-label partner · master policy authority</DocP>
          </div>

          <div className="space-y-4 pt-2">
            <div className="space-y-1">
              <DocP>
                <Strong>CHILD SUB-TENANT SV-001</Strong>
              </DocP>
              <DocP>Alder &amp; Finch · Coverage Active</DocP>
              <DocP>LAST AUDIT: 2026-07-08 14:32 UTC | VLT RETENTION: 1,042 days remaining (1,095-day anchor)</DocP>
            </div>
            <div className="space-y-1">
              <DocP>
                <Strong>CHILD SUB-TENANT SV-002</Strong>
              </DocP>
              <DocP>Northstar Health · Audit Pending</DocP>
              <DocP>LAST AUDIT: 2026-06-29 09:14 UTC | VLT RETENTION: 987 days remaining (1,095-day anchor)</DocP>
            </div>
            <div className="space-y-1">
              <DocP>
                <Strong>CHILD SUB-TENANT SV-003</Strong>
              </DocP>
              <DocP>Meridian Capital · Coverage Active</DocP>
              <DocP>LAST AUDIT: 2026-07-09 18:06 UTC | VLT RETENTION: 1,081 days remaining (1,095-day anchor)</DocP>
            </div>
            <div className="space-y-1">
              <DocP>
                <Strong>CHILD SUB-TENANT SV-004</Strong>
              </DocP>
              <DocP>Civic Transit Authority · Coverage Active</DocP>
              <DocP>LAST AUDIT: 2026-07-09 16:22 UTC | VLT RETENTION: 1,067 days remaining (1,095-day anchor)</DocP>
            </div>
          </div>
        </div>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>LICENSING STRUCTURE</SectionH2>
        <LeadH2>One wholesale discount. Every tier. Every client.</LeadH2>
        <DocP>
          Your clients use the exact same tiers as direct clients (Emergent, Practice, Firm, Enterprise, and Sovereign
          across VLT, Record, Clearance, and Tribunal), so a client can scale from one tier to the next without
          re-papering terms. There are no capacity pools, usage audits, or automatic graduation cliffs. You set your own
          resale price (subject to applicable competition law) and retain your advisory and software margin.
        </DocP>
        <ul className="list-disc space-y-4 pl-6 text-prague-bone/80">
          <li>
            <Strong>Standard Partner (By Application)</Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <Strong>Billing Model:</Strong> Annual platform access fee + flat wholesale discount per sub-client.
              </li>
              <li>
                <Strong>Includes:</Strong> White-labeled Partner Portal, custom domain (CNAME), branded reports,
                dedicated KMS root, and pay-as-you-go sub-client provisioning across Record and Clearance (including
                add-ons and overages).
              </li>
            </ul>
          </li>
          <li>
            <Strong>Founding Partner (Invitation Only)</Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <Strong>Billing Model:</Strong> Prepaid annual wholesale commitment, drawn down per sub-client at a
                deeper wholesale discount.
              </li>
              <li>
                <Strong>Includes:</Strong> Everything in Standard Partner, plus a dedicated single-tenant Sovereign Node
                cluster for your client tenants, wholesale resale rights for Tribunal (autonomous agent runtime guard)
                and the Forensic Discovery Module, and an invitation to the annual EXFCT Counsel advisory forum.
              </li>
            </ul>
          </li>
          <li>
            <Strong>Global Partner (Invitation Only)</Strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>
                <Strong>Billing Model:</Strong> Prepaid annual wholesale commitment, drawn down per sub-client at the
                deepest wholesale discount.
              </li>
              <li>
                <Strong>Includes:</Strong> Everything in Founding Partner, multi-region sovereign deployment (US/EU/UK),
                custom statutory policy-pack co-engineering, and optional territory or vertical exclusivity addendum.
              </li>
            </ul>
          </li>
        </ul>
        <DocP>
          Partner pricing schedules are provided upon application under the confidential Partner Pricing Schedule.
          Founding Partner and Global Partner designations confer commercial wholesale and infrastructure privileges
          only and grant no equity, voting, management, or corporate governance rights in CIVITAS GROUP LLC or FYNYGRYF
          GROUP LLC.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <LeadH2>Lift as we climb.</LeadH2>
        <DocP>
          Standard Partner is open{" "}
          <Link href="/contact?interest=partner" className={linkClass}>
            by application
          </Link>
          . Founding Partner and Global Partner are by invitation.
        </DocP>
        <DocP>
          Contact: CIVITAS GROUP LLC d/b/a EXFCT · 1501 Tulane Street, Houston, TX 77008 ·{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>{" "}
          · (+1) 954-685-2960.
        </DocP>
      </section>
    </>
  )
}
