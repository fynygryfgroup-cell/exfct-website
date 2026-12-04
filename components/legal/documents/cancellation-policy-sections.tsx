import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function CancellationPolicySections(props: { primitives: LegalPrimitives }): JSX.Element {
  const {
    DocTitle,
    LastUpdatedLine,
    RadicalWrap,
    RadicalH2,
    LeadH2,
    SectionH2,
    ItalicLead,
    PlainEm,
    AddressBlock,
    DocP,
    Strong,
    Hr,
    linkClass,
  } = props.primitives

  return (
    <>
      <header className="space-y-4">
        <DocTitle>Cancellation Policy</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted enterprise clients, your executed Master Services Agreement (MSA) controls.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide translates our Cancellation Policy into plain English. Because we provision dedicated cryptographic
          infrastructure and multi-year evidentiary storage, standard consumer e-commerce return rules do not apply to
          our core products.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. PROVISIONED INFRASTRUCTURE IS FINAL SALE:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Because provisioning isolated tenant namespaces, KMS keys, and
              cryptographic VLT storage requires non-recoverable infrastructure allocation, subscription fees are
              non-refundable once provisioned, except as expressly provided in your MSA.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. STANDARD SUBSCRIPTION CANCELLATION:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> You may cancel renewal of your subscription at any time through your
              account portal or by written notice prior to your renewal window, and you will not be billed for the next
              term.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. 90-DAY EXPORT &amp; VLT LEGAL ESCROW:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Upon termination, you have 90 days to export your sealed VLT records in
              machine-readable format, or you may elect VLT Legal Escrow cold storage to satisfy 1,095-day or 1,460-day
              statutory retention requirements.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: MSA supremacy</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> This Cancellation Policy applies to self-service subscriptions and public portal
          interactions managed through exfct.com.
        </DocP>
        <DocP>
          For Enterprise, Practice, Firm, and Sovereign-tier clients utilizing the EXFCT Products (VLT, Record,
          Clearance, and Tribunal), cancellation, termination, pro-rata remedies, data export, and VLT Legal Escrow
          procedures are strictly governed by your executed Master Services Agreement (MSA) and Order Form. In the event
          of any conflict between this public policy and your executed MSA, the MSA shall strictly control.
        </DocP>
        <DocP>
          Thank you for utilizing CIVITAS GROUP LLC (doing business as EXFCT). Please review below for more information
          on our cancellation, renewal, and post-termination data policies.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. SUBSCRIPTION CANCELLATIONS &amp; NON-RENEWAL</SectionH2>
        <DocP>
          You may cancel renewal of your subscription through your EXFCT account portal or by sending written notice to{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>{" "}
          at least thirty (30) days (or sixty (60) days for multi-year commitments) prior to the end of your current
          subscription term. Cancellation takes effect at the end of the current paid billing period.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>2. SOFTWARE SUBSCRIPTIONS &amp; COMPUTE ALLOCATIONS (FINAL SALE)</SectionH2>
        <DocP>
          Subscription fees, API request allocations, token ingestion volume, and custom policy-pack engineering
          deliverables are non-cancellable and non-refundable once the billing period or statement of work has
          commenced, except in the event of CIVITAS GROUP LLC&apos;s uncured material breach or persistent SLA failure
          as expressly set forth in your MSA and Service Level Addendum.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>3. POST-TERMINATION DATA EXPORT &amp; VLT LEGAL ESCROW</SectionH2>
        <DocP>Following expiration or termination of a subscription:</DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>90-Day Retrieval Window:</Strong> Clients have ninety (90) days to export sealed VLT records, Merkle
            verification receipts, and Chain-of-Custody logs in standard machine-readable formats (JSON/CSV).
          </li>
          <li>
            <Strong>VLT Legal Escrow:</Strong> If statutory retention floors (such as a 1,095-day or 1,460-day retention
            period) or active litigation holds require continued preservation beyond 90 days, Clients may elect
            read-only VLT Legal Escrow preservation at the rates specified in their Order Form.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>4. DEDICATED HARDWARE APPLIANCES (IF APPLICABLE)</SectionH2>
        <DocP>
          Only where CIVITAS GROUP LLC has expressly contracted in a signed Order Form to ship dedicated on-premise
          hardware appliances, returns of defective or unopened hardware must be authorized in writing via a Return
          Merchandise Authorization (RMA) issued by{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>{" "}
          within thirty (30) days of delivery. Returned hardware must be undamaged, untampered with, and scrubbed of all
          Client Data prior to shipment.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>5. B2B COMMERCIAL SCOPE</SectionH2>
        <DocP>
          EXFCT Products and Services are offered exclusively to commercial, institutional, and governmental
          organizations for business and regulatory compliance purposes, and are not consumer goods.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>6. CONTACT US</SectionH2>
        <DocP>
          If you have any questions concerning our cancellation or post-termination policies, please contact us at:
        </DocP>
        <AddressBlock>
          CIVITAS GROUP LLC (d/b/a EXFCT)
          <br />
          1501 Tulane Street
          <br />
          Houston, TX 77008
          <br />
          United States
          <br />
          Phone: (+1) 954-685-2960
          <br />
          Email:{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>
        </AddressBlock>
      </section>
    </>
  )
}
