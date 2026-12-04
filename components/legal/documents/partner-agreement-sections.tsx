import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function PartnerAgreementSections(props: { primitives: LegalPrimitives }): JSX.Element {
  const {
    DocTitle,
    LastUpdatedLine,
    RadicalWrap,
    RadicalH2,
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
        <DocTitle>Partner Agreement</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted white-label partners, your executed White-Label Partner Agreement and Partner
          Order Form control.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide sets forth the operative terms governing white-label distribution, sublicensing, downstream
          customer protections, attribution, and wholesale billing across the EXFCT partner channel.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. CLEAR WHITE-LABEL &amp; SUBLICENSING AUTHORITY:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Grants authorized partners the non-exclusive right to brand, bundle, and
              resell VLT, Record, Clearance, and Tribunal to downstream business clients under the partner&apos;s own
              domain and visual identity.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. INDEPENDENT CUSTODIAN &amp; &quot;POWERED BY EXFCT&quot; LOCK:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> CIVITAS GROUP LLC operates the underlying cryptographic VLT perimeter so
              your clients&apos; records retain independent third-party evidentiary credibility behind the canonical
              &quot;Powered by EXFCT&quot; attribution lock.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. CLEAN WHOLESALE BILLING &amp; NO GOVERNANCE ENTANGLEMENTS:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Every sub-client is billed or drawn down at your flat wholesale discount
              off direct retail list price, you set your own resale pricing, and partner tiers grant commercial rights
              without equity or corporate governance obligations.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <Hr />

      <section className="space-y-4">
        <SectionH2>EXFCT WHITE-LABEL PARTNER AGREEMENT</SectionH2>
      </section>

      <section className="space-y-4">
        <SectionH2>1. Parties &amp; Cooperative Distribution</SectionH2>
        <DocP>
          This White-Label Partner Agreement (&quot;Agreement&quot;) is entered into as of the Partner Order Form
          Effective Date between CIVITAS GROUP LLC, a Delaware limited liability company doing business as EXFCT
          (&quot;CIVITAS&quot;), with offices at 1501 Tulane Street, Houston, TX 77008, and the counterparty identified
          on the applicable Partner Order Form (&quot;Partner&quot;). Subject to Partner&apos;s payment of fees and
          compliance with this Agreement, CIVITAS grants Partner a non-exclusive, non-transferable, revocable right to
          market, re-brand, bundle, and resell the EXFCT Products identified on the Partner Order Form (VLT, Record,
          Clearance, and/or Tribunal) to Partner&apos;s downstream business clients (&quot;End Customers&quot;),
          provision isolated Sub-Tenant Environments, and grant non-exclusive end-user sublicenses solely for each End
          Customer&apos;s internal business operations. Every End Customer interface — Portal, reports, and dashboards —
          may carry Partner&apos;s logo, color palette, and custom domain (CNAME), while CIVITAS operates the underlying
          cryptographic and enforcement infrastructure.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>2. Cryptographic Perimeter &amp; Managed Service Integrity</SectionH2>
        <DocP>
          The Machine-Readable Artifact (MRA) formats, enforcement engines, and KMS/HSM cryptographic signing keys never
          leave CIVITAS&apos;s managed cryptographic perimeter. End Customers see Partner&apos;s brand; CIVITAS operates
          the sovereign VLT ledger as an independent third-party custodian. Partner shall not alter, strip, or
          misrepresent SHA3-256 hashes, Ed25519 signatures, per-tenant Merkle proofs, or Chain-of-Custody attestations.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>3. Canonical Attribution Lock (&quot;Powered by EXFCT&quot;)</SectionH2>
        <DocP>
          &quot;Powered by EXFCT&quot; (and, where referencing statutory policy repositories, &quot;Backed by the
          Regulation Registry&quot;) must appear prominently in the footer of every White-Label interface, portal, audit
          report, API response header, and cryptographic certificate as the canonical attribution lock. Maintaining this
          attribution lock is a material condition of wholesale partner pricing and may not be removed, obscured, or
          altered. Failure to maintain the attribution lock after fifteen (15) days&apos; written notice entitles
          CIVITAS to suspend Partner&apos;s wholesale discount and revert Partner to standard direct retail pricing.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>4. Downstream Customer Terms &amp; Partner Responsibilities</SectionH2>
        <DocP>
          Before provisioning any Sub-Tenant Environment, Partner must bind each End Customer to a written Downstream
          Customer Agreement at least as protective of CIVITAS and its licensors (including FYNYGRYF GROUP LLC) as the
          EXFCT Master Services Agreement, including use restrictions, non-legal-advice disclaimers, limitations of
          liability, exclusion of personal liability, and an Acceptable Use Policy. Partner is the sole administrator of
          its Sub-Tenant Environments and bears sole responsibility for End Customer support, Notification Matrix
          configuration, Fault Line Report delivery, subpoena response coordination, and statutory data-breach
          notifications. CIVITAS has no contractual privity with, or direct duty to, End Customers.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>5. Invoicing, Payment Agent &amp; Resale Pricing Freedom</SectionH2>
        <DocP>
          Partner invoices End Customers directly, and CIVITAS invoices Partner (directly or through its authorized
          payment processing and treasury collection agent, FYNYGRYF GROUP LLC). Partner pays an annual Platform Access
          Fee (Standard Partner) or a Prepaid Annual Wholesale Drawdown Commitment (Founding Partner / Global Partner),
          and every End Customer subscription, add-on, and overage is billed or debited at Partner&apos;s flat wholesale
          discount off direct retail price per the Partner Pricing Schedule. Partner&apos;s payment obligations to
          CIVITAS are independent of Partner&apos;s collections from End Customers. Partner is free to determine its own
          resale prices and service bundles (subject to applicable competition law, including EEA/UK rules prohibiting
          resale price maintenance).
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>6. Lift As We Climb &amp; No Governance Rights</SectionH2>
        <DocP>
          Partner participation spans three tracks: Standard Partner (by application), Founding Partner (by invitation),
          and Global Partner (by invitation). End Customers are provisioned at matching Direct Tiers (Emergent through
          Sovereign) with no capacity pools or automatic graduation triggers. Invitation-only designation as a Founding
          Partner or Global Partner grants commercial wholesale and dedicated infrastructure privileges only and confers
          no voting, equity, management, fiduciary, or corporate governance rights in CIVITAS GROUP LLC or FYNYGRYF
          GROUP LLC.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>7. Term, Termination &amp; VLT Legal Escrow</SectionH2>
        <DocP>
          This Agreement continues for the term stated on the Partner Order Form. Upon termination, Partner&apos;s right
          to provision new End Customers immediately ends, and active Sub-Tenant records remain subject to their
          contracted retention floor (1,095 or 1,460 days), 90-day data portability rights, and optional
          post-termination VLT Legal Escrow preservation.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>8. Trademarks, MSA Incorporation &amp; Governing Law</SectionH2>
        <DocP>
          EXFCT, VLT, Record, Clearance, Tribunal, and Regulation Registry are trademarks of CIVITAS GROUP LLC or its
          licensors. Except as expressly modified herein, the EXFCT Master Services Agreement (including
          Confidentiality, Security, Indemnification, Limitation of Liability, Texas governing law, and exclusive venue
          in Harris County, Texas / U.S. District Court for the Southern District of Texas) is incorporated by
          reference.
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
