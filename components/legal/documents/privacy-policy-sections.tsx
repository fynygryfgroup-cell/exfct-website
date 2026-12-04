import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function PrivacyPolicySections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Privacy Policy</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted enterprise clients, your executed Master Services Agreement (MSA) controls.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide translates our Privacy Policy into plain English. As an evidentiary compliance infrastructure
          provider, we draw a hard architectural and legal line between public website interactions and your
          cryptographically isolated enterprise VLT records.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. WEBSITE DATA VS. ENTERPRISE VLT DATA:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> When you browse{" "}
              <a href="https://exfct.com" className={linkClass}>
                exfct.com
              </a>{" "}
              or submit a demo form, we collect standard business contact and telemetry data. Data routed through your
              enterprise EXFCT Products (VLT, Record, Clearance, and Tribunal) is strictly isolated and governed by your
              MSA and Software DPA.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. ZERO AI TRAINING ON YOUR DATA:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> We never use your enterprise VLT records, prompts, completions, policy
              packs, or website inquiries to train or fine-tune AI models.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. TAMPER-EVIDENT RETENTION:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Records sealed inside the VLT are preserved on immutable, append-only
              storage for your contracted retention floor (such as 1,095 days or 1,460 days) to preserve evidentiary
              integrity.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: MSA &amp; DPA supremacy</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> This Privacy Policy applies strictly to interactions with our public-facing
          website (exfct.com), demo and partner application forms, and general business communications.
        </DocP>
        <DocP>
          For clients utilizing EXFCT Products (VLT, Record, Clearance, and Tribunal), all payload evaluations,
          cryptographic logs, metadata, and telemetry are governed exclusively by your executed EXFCT Master Services
          Agreement (MSA) and Software Data Processing Addendum (DPA), under which CIVITAS GROUP LLC acts strictly as a
          Data Processor / Service Provider.
        </DocP>
        <DocP>
          This Privacy Notice for CIVITAS GROUP LLC, a Delaware limited liability company doing business as EXFCT
          (&quot;CIVITAS,&quot; &quot;EXFCT,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), describes how we
          collect, use, disclose, and protect personal information when you visit exfct.com or interact with our public
          services (&quot;Public Services&quot;). If you have questions or privacy requests, contact us at{" "}
          <a href="mailto:privacy@exfct.com" className={linkClass}>
            privacy@exfct.com
          </a>
          .
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. WHAT INFORMATION WE COLLECT</SectionH2>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>Information You Provide:</Strong> Name, work email address, phone number, job title, company name,
            industry vertical, and inquiry details submitted via contact, early access, demonstration, or white-label
            partner qualification forms, as well as portal account credentials.
          </li>
          <li>
            <Strong>Billing &amp; Transaction Information:</Strong> Billing contact details and payment confirmation
            metadata. Standard card and automated ACH payments are processed by PCI-DSS Level 1 compliant processors
            (such as Stripe) administered by our authorized collection agent, FYNYGRYF GROUP LLC. Institutional orders
            are settled via ACH or wire transfer.
          </li>
          <li>
            <Strong>Automatically Collected Telemetry:</Strong> IP address, browser type, device characteristics,
            operating system, referring URLs, pages viewed, and security logs collected to operate and protect the
            Public Services.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>2. HOW WE USE YOUR INFORMATION</SectionH2>
        <DocP>We process Public Services personal information to:</DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>Respond to inquiries, schedule product demonstrations, and evaluate white-label partner applications;</li>
          <li>Provision and authenticate portal accounts and deliver requested technical documentation;</li>
          <li>Operate, secure, debug, and improve the Public Services and prevent fraud or unauthorized scraping;</li>
          <li>
            Send administrative notices and requested regulatory or product updates (with unsubscribe links in every
            marketing communication); and
          </li>
          <li>Comply with applicable legal, tax, and audit obligations.</li>
          <li>
            <Strong>Zero AI Training Commitment:</Strong> CIVITAS GROUP LLC does not use customer VLT records,
            Clearance/Tribunal payloads, or personal information submitted through Public Services to train or improve
            artificial intelligence models.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>3. WHEN AND WITH WHOM WE SHARE PERSONAL INFORMATION</SectionH2>
        <DocP>
          We do not sell personal information for monetary consideration and do not share personal information for
          cross-context behavioral advertising. We disclose personal information only to:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            <Strong>Service Providers &amp; Subprocessors:</Strong> Hosting, security monitoring, analytics, CRM, and
            payment-processing providers bound by written confidentiality and data-protection obligations;
          </li>
          <li>
            <Strong>Ecosystem Affiliates:</Strong> Our parent ecosystem entity, FYNYGRYF GROUP LLC, solely for shared
            infrastructure operations, security administration, and authorized payment collection in accordance with
            this Privacy Policy;
          </li>
          <li>
            <Strong>Legal &amp; Safety Requirements:</Strong> Courts, regulators, or law enforcement when required by
            valid legal process or reasonably necessary to protect rights, safety, or security; and
          </li>
          <li>
            <Strong>Corporate Transactions:</Strong> In connection with a merger, reorganization, financing, or sale of
            assets.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>4. COOKIES AND TRACKING TECHNOLOGIES</SectionH2>
        <DocP>
          We use strictly necessary cookies for site security and navigation, and optional analytics technologies to
          understand aggregate site traffic. Where required by law (including the EEA and UK), non-essential cookies are
          deployed only with your consent. We honor Global Privacy Control (GPC) browser signals as valid opt-out
          requests where applicable under state privacy laws.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>5. DATA RETENTION &amp; SECURITY</SectionH2>
        <DocP>
          We retain Public Services personal information only for as long as necessary to fulfill the purposes described
          in this Notice, maintain active business relationships, or comply with legal recordkeeping duties. Enterprise
          VLT records are retained according to your Order Form schedule (defaulting to 1,095 days) under AES-256-GCM
          encryption at rest, TLS 1.3 in transit, SHA3-256 hashing, and Ed25519 cryptographic signatures.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>6. MINORS</SectionH2>
        <DocP>
          The Public Services are intended strictly for business professionals aged 18 and older. We do not knowingly
          collect personal information from individuals under 18. If you believe a minor has submitted information to
          us, please contact{" "}
          <a href="mailto:privacy@exfct.com" className={linkClass}>
            privacy@exfct.com
          </a>{" "}
          for immediate deletion.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>7. YOUR PRIVACY RIGHTS (U.S. STATE PRIVACY LAWS, GDPR &amp; UK GDPR)</SectionH2>
        <DocP>
          Depending on your jurisdiction—including residents of Texas (TDPSA), California (CCPA/CPRA), Colorado (CPA),
          Virginia, Utah, and individuals in the EEA, UK, or Switzerland—you may have the right to:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>Access and obtain a portable copy of your personal information;</li>
          <li>Request correction of inaccurate personal information;</li>
          <li>Request deletion of your personal information (subject to statutory exceptions);</li>
          <li>Opt out of marketing communications or non-essential analytics; and</li>
          <li>Appeal a denial of your privacy request without discrimination.</li>
        </ul>
        <DocP>
          To exercise your rights, email{" "}
          <a href="mailto:privacy@exfct.com" className={linkClass}>
            privacy@exfct.com
          </a>{" "}
          with the subject line &quot;Privacy Rights Request.&quot; EEA and UK individuals may also lodge a complaint
          with their local data protection supervisory authority.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>8. ARCHITECTURAL ISOLATION OF EXFCT ENTERPRISE DATA</SectionH2>
        <DocP>
          By architectural mandate, CIVITAS GROUP LLC isolates all EXFCT enterprise and partner sub-tenant traffic (VLT,
          Record, Clearance, and Tribunal) from public marketing systems. Client inference payloads and sealed VLT
          records are partitioned per tenant, encrypted with dedicated KMS/HSM keys, and never shared across sister
          businesses or ingested into AI training pipelines.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>9. UPDATES &amp; CONTACT INFORMATION</SectionH2>
        <DocP>
          We may update this Privacy Policy periodically by posting a revised version with an updated &quot;Last
          updated&quot; date. Contact our Privacy &amp; Data Protection Office at:
        </DocP>
        <AddressBlock>
          CIVITAS GROUP LLC (d/b/a EXFCT)
          <br />
          Attn: Privacy &amp; Data Protection Officer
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
          <a href="mailto:privacy@exfct.com" className={linkClass}>
            privacy@exfct.com
          </a>{" "}
          (Legal:{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>
          )
        </AddressBlock>
      </section>
    </>
  )
}
