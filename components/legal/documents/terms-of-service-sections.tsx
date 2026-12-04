import type { LegalPrimitives } from "@/components/legal/LegalDoc"

export function TermsOfServiceSections(props: { primitives: LegalPrimitives }): JSX.Element {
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
        <DocTitle>Terms of Service</DocTitle>
        <LastUpdatedLine />
        <ItalicLead>
          The following summary highlights key operational boundaries for convenience only. The binding legal terms
          follow below; for contracted enterprise clients, your executed Master Services Agreement (MSA) controls.
        </ItalicLead>
      </header>

      <RadicalWrap>
        <RadicalH2>Your core protections</RadicalH2>
        <DocP>
          This guide translates our Website Terms of Service into plain English. It clarifies the boundary between
          browsing our public website or self-service portals and licensing our enterprise compliance infrastructure.
        </DocP>
        <div className="space-y-5">
          <div className="space-y-2">
            <DocP>
              <Strong>1. MSA SUPREMACY:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> These Terms of Service govern your use of our public website (
              <a href="https://exfct.com" className={linkClass}>
                exfct.com
              </a>
              ) and public portals. If you sign an EXFCT Master Services Agreement (MSA) and Order Form, your MSA
              completely overrides and controls your paid software subscription.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>2. INFORMATIONAL CONTENT VS. DETERMINISTIC INFRASTRUCTURE:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Website calculators, statutory trackers, and white papers are provided
              for informational purposes only and do not constitute legal advice. Your paid EXFCT deployment (VLT,
              Record, Clearance, and Tribunal) is backed by the warranties and SLAs in your MSA.
            </DocP>
          </div>
          <div className="space-y-2">
            <DocP>
              <Strong>3. PROHIBITED ACTIONS:</Strong>
            </DocP>
            <DocP>
              <PlainEm>Plain English:</PlainEm> Do not scrape our site, probe our security controls, reverse-engineer
              our software or Machine-Readable Artifact (MRA) schemas, or use our services to violate applicable law.
            </DocP>
          </div>
        </div>
      </RadicalWrap>

      <section className="mt-10 space-y-4">
        <LeadH2>Critical enterprise distinction: MSA supremacy and scope of terms</LeadH2>
        <DocP>
          <Strong>Please Note:</Strong> These Terms of Service (&quot;Legal Terms&quot;) apply strictly to your access
          and use of the public-facing EXFCT marketing website (exfct.com), public documentation, interactive statutory
          calculators, and self-service intake portals (&quot;Public Services&quot;).
        </DocP>
        <DocP>
          For clients and white-label partners utilizing EXFCT Products (VLT, Record, Clearance, and Tribunal), all
          software access, cryptographic sealing, inline perimeter policy gating, autonomous agent runtime controls,
          data processing, and service level commitments are strictly and exclusively governed by your executed EXFCT
          Master Services Agreement (MSA), Order Form, and Software Data Processing Addendum (DPA). In the event of any
          conflict between these Legal Terms and an executed MSA, the terms of the MSA strictly control.
        </DocP>
        <DocP>
          We are CIVITAS GROUP LLC, a Delaware limited liability company doing business as EXFCT (&quot;CIVITAS,&quot;
          &quot;EXFCT,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), with principal offices at 1501 Tulane
          Street, Houston, TX 77008, United States. CIVITAS GROUP LLC is the sole contracting party for EXFCT products
          and operates within the FYNYGRYF GROUP LLC ecosystem.
        </DocP>
        <DocP>
          You can contact us by phone at (+1) 954-685-2960, by email at{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>
          , or by mail at 1501 Tulane Street, Houston, TX 77008, United States.
        </DocP>
        <DocP>
          These Legal Terms constitute a legally binding agreement made between you, whether personally or on behalf of
          a commercial, institutional, or governmental entity (&quot;you&quot;), and CIVITAS GROUP LLC, concerning your
          access to and use of the Public Services. By accessing or using the Public Services, you represent that you
          have read, understood, and agreed to be bound by all of these Legal Terms. IF YOU DO NOT AGREE WITH ALL OF
          THESE LEGAL TERMS, YOU ARE EXPRESSLY PROHIBITED FROM USING THE PUBLIC SERVICES AND MUST DISCONTINUE USE
          IMMEDIATELY.
        </DocP>
        <DocP>
          The Public Services are intended strictly for business and institutional users who are at least 18 years old.
          Persons under the age of 18 are not permitted to access or register for the Public Services.
        </DocP>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>Table of contents</SectionH2>
        <ol className="list-decimal space-y-1.5 pl-6 text-prague-bone/80">
          <li>OUR PUBLIC SERVICES &amp; NO LEGAL ADVICE DISCLAIMER</li>
          <li>INTELLECTUAL PROPERTY RIGHTS &amp; TRADEMARKS</li>
          <li>USER REPRESENTATIONS &amp; ENTITY AUTHORITY</li>
          <li>PORTAL REGISTRATION &amp; CREDENTIAL SECURITY</li>
          <li>PRODUCTS, ROADMAP &amp; AVAILABILITY</li>
          <li>PURCHASES, PAYMENT RAILS &amp; COLLECTION AGENT</li>
          <li>SUBSCRIPTIONS, RENEWAL &amp; CANCELLATION</li>
          <li>SOFTWARE &amp; DOCUMENTATION</li>
          <li>PROHIBITED ACTIVITIES</li>
          <li>USER SUBMISSIONS &amp; FEEDBACK LICENSE</li>
          <li>THIRD-PARTY WEBSITES &amp; INTEGRATIONS</li>
          <li>SERVICES MANAGEMENT &amp; MONITORING</li>
          <li>PRIVACY POLICY &amp; COOKIE NOTICE</li>
          <li>COPYRIGHT &amp; INTELLECTUAL PROPERTY INFRINGEMENTS</li>
          <li>TERM AND TERMINATION</li>
          <li>MODIFICATIONS AND INTERRUPTIONS</li>
          <li>EXPORT CONTROLS &amp; ECONOMIC SANCTIONS</li>
          <li>GOVERNING LAW</li>
          <li>EXCLUSIVE VENUE &amp; DISPUTE RESOLUTION</li>
          <li>CORRECTIONS</li>
          <li>DISCLAIMER OF WARRANTIES</li>
          <li>LIMITATIONS OF LIABILITY</li>
          <li>INDEMNIFICATION</li>
          <li>USER DATA &amp; ARCHITECTURAL ISOLATION</li>
          <li>ELECTRONIC COMMUNICATIONS, TRANSACTIONS, AND SIGNATURES</li>
          <li>MISCELLANEOUS &amp; CONTACT US</li>
        </ol>
      </section>

      <Hr />

      <section className="space-y-4">
        <SectionH2>1. OUR PUBLIC SERVICES &amp; NO LEGAL ADVICE DISCLAIMER</SectionH2>
        <DocP>
          The information provided on the Public Services is not intended for distribution to or use by any person or
          entity in any jurisdiction or country where such distribution or use would be contrary to law or regulation.
        </DocP>
        <DocP>
          <Strong>No Legal, Regulatory, or Audit Advice:</Strong> CIVITAS GROUP LLC is a technology infrastructure
          provider, not a law firm, audit firm, or regulatory authority. All content on the Public Services—including
          statutory timelines, penalty comparisons, regulatory matrices, risk calculators, white papers, sample
          certificates, and product descriptions—is provided for general informational and educational purposes only.
          Nothing on the Public Services constitutes legal, regulatory, financial, or compliance advice, creates an
          attorney-client or fiduciary relationship, or guarantees that using any EXFCT Product will satisfy your legal
          obligations under any statute (including the EU AI Act, Colorado SB 26-189, California SB 942, Texas TRAIGA,
          or HIPAA) or ensure the admissibility of records in any judicial or administrative proceeding.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>2. INTELLECTUAL PROPERTY RIGHTS &amp; TRADEMARKS</SectionH2>
        <DocP>
          We are the owner or authorized licensee (including under license from FYNYGRYF GROUP LLC) of all intellectual
          property rights in our Public Services and EXFCT Products, including all source code, object code, databases,
          cryptographic schemas, Machine-Readable Artifact (MRA) formats, policy-pack architectures, software, website
          designs, text, diagrams, white papers, and graphics (collectively, the &quot;Content&quot;), as well as the
          trademarks, service marks, and logos contained therein (the &quot;Marks&quot;). EXFCT, VLT, Record,
          Clearance, Tribunal, and Regulation Registry are trademarks or service marks of CIVITAS GROUP LLC or its
          licensors. Except as expressly permitted in these Legal Terms or an executed MSA, no part of the Public
          Services, Content, or Marks may be copied, reproduced, scraped, reverse-engineered, republished, translated,
          or distributed for any commercial purpose without our express prior written permission.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>3. USER REPRESENTATIONS &amp; ENTITY AUTHORITY</SectionH2>
        <DocP>
          By using the Public Services, you represent and warrant that: (1) all registration and inquiry information
          you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such
          information; (3) if you are acting on behalf of a company or organization, you have full legal authority to
          bind that entity to these Legal Terms; (4) you are at least 18 years of age; (5) you will not access the
          Public Services through unauthorized automated or non-human means; and (6) your use of the Public Services
          will comply with all applicable laws and regulations.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>4. PORTAL REGISTRATION &amp; CREDENTIAL SECURITY</SectionH2>
        <DocP>
          You may be required to register for an account to access certain evaluation portals, documentation hubs, or
          self-service checkout workflows. You agree to keep your login credentials, multi-factor authentication tokens,
          and API keys strictly confidential and are fully responsible for all activity occurring under your account. We
          reserve the right to reclaim or disable any username or portal identifier that infringes third-party rights or
          violates these Legal Terms.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>5. PRODUCTS, ROADMAP &amp; AVAILABILITY</SectionH2>
        <DocP>
          Descriptions of EXFCT Products (VLT, Record, Clearance, and Tribunal), deployment tiers (Emergent, Practice,
          Firm, Enterprise, and Sovereign), add-on modules, and upcoming roadmap capabilities on the Public Services are
          informational and subject to change without notice. We reserve the right to modify, suspend, or discontinue
          any public feature or self-service tier at any time. No description or pricing reference on the Public
          Services constitutes a binding commercial offer until incorporated into a written Order Form executed by
          authorized representatives of CIVITAS GROUP LLC.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>6. PURCHASES, PAYMENT RAILS &amp; COLLECTION AGENT</SectionH2>
        <DocP>
          Where self-service checkout is enabled for eligible tiers, fees may be settled via authorized corporate credit
          cards, debit cards, or automated clearinghouse (ACH) rails. Institutional Enterprise, Sovereign, and
          White-Label Partner engagements are settled via ACH or institutional wire transfer pursuant to an executed
          Order Form. You agree to provide current, complete, and accurate billing and tax-exemption information for all
          purchases.
        </DocP>
        <DocP>
          <Strong>Authorized Payment Collection Agent:</Strong> CIVITAS GROUP LLC may designate its affiliate, FYNYGRYF
          GROUP LLC, as its authorized payment processing and treasury collection agent. Invoices and receipts may
          display the designation &quot;EXFCT — Provided by CIVITAS GROUP LLC. Payment processing and treasury
          collection administered by FYNYGRYF GROUP LLC as authorized collection agent.&quot; Receipt of cleared funds by
          FYNYGRYF GROUP LLC fully discharges your corresponding payment obligation to CIVITAS GROUP LLC.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>7. SUBSCRIPTIONS, RENEWAL &amp; CANCELLATION</SectionH2>
        <DocP>
          Paid software subscriptions are governed by your applicable Order Form, MSA, and our{" "}
          <a href="/cancellation" className={linkClass}>
            Cancellation Policy
          </a>{" "}
          (exfct.com/cancellation). Unless otherwise specified in an Order Form, annual subscriptions automatically
          renew for successive twelve (12) month periods unless written notice of non-renewal is delivered at least
          thirty (30) days (or sixty (60) days for multi-year commitments) prior to the end of the then-current
          subscription term.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>8. SOFTWARE &amp; DOCUMENTATION</SectionH2>
        <DocP>
          Any software, SDKs, CLI tools, or technical documentation made available through the Public Services is
          governed by the terms of the applicable MSA or accompanying license agreement. Any evaluation software or
          documentation provided without a signed MSA is provided strictly &quot;AS IS&quot; without warranty or support
          commitment of any kind.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>9. PROHIBITED ACTIVITIES</SectionH2>
        <DocP>
          You may access and use the Public Services solely for lawful business evaluation and authorized purposes. You
          agree not to:
        </DocP>
        <ul className="list-disc space-y-2 pl-6 text-prague-bone/80">
          <li>
            Reverse engineer, decompile, disassemble, decode, or attempt to derive the source code, underlying
            algorithms, Machine-Readable Artifact (MRA) formats, cryptographic schemas, or policy-engine internals of
            any EXFCT Product (VLT, Record, Clearance, or Tribunal);
          </li>
          <li>
            Bypass, probe, penetration-test, overload, or interfere with tenant isolation boundaries, KMS/HSM encryption
            controls, rate limits, or website security mechanisms without prior written authorization;
          </li>
          <li>
            Deploy unauthorized automated scripts, bots, spiders, or scrapers to harvest website content, pricing
            matrices, or regulatory databases;
          </li>
          <li>Trick, defraud, or mislead us or other users, or impersonate another person or organization;</li>
          <li>Upload or transmit viruses, Trojan horses, ransomware, or malicious payloads;</li>
          <li>
            Use the Public Services or website content to build, train, fine-tune, or benchmark a competing product or
            service; or
          </li>
          <li>
            Use the Public Services in any manner that violates applicable laws, export controls, sanctions, or
            third-party intellectual property or privacy rights.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <SectionH2>10. USER SUBMISSIONS &amp; FEEDBACK LICENSE</SectionH2>
        <DocP>
          Any inquiries, suggestions, enhancement requests, or feedback you voluntarily submit through public forms or
          communications (&quot;Feedback&quot;) are non-confidential and non-proprietary. By submitting Feedback, you
          grant CIVITAS GROUP LLC a worldwide, perpetual, irrevocable, royalty-free right to use, copy, modify, and
          incorporate such Feedback into our Products and Services without restriction or compensation. (This section
          does not apply to confidential customer payloads, prompts, or sealed records governed by an executed MSA and
          NDA.)
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>11. THIRD-PARTY WEBSITES &amp; INTEGRATIONS</SectionH2>
        <DocP>
          The Public Services may contain links to third-party websites or reference third-party cloud providers, SIEM
          platforms, and foundation model providers. CIVITAS GROUP LLC does not control, endorse, or assume
          responsibility for the content, availability, security, or privacy practices of any third-party website or
          service.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>12. SERVICES MANAGEMENT &amp; MONITORING</SectionH2>
        <DocP>
          We reserve the right, but not the obligation, to: (1) monitor the Public Services for violations of these
          Legal Terms; (2) take appropriate legal action against anyone who violates applicable law or these Legal
          Terms; (3) restrict or block automated traffic or abusive requests; and (4) manage the Public Services in a
          manner designed to protect our rights, infrastructure integrity, and user security.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>13. PRIVACY POLICY &amp; COOKIE NOTICE</SectionH2>
        <DocP>
          We care about data privacy and security. Please review our{" "}
          <a href="/privacy" className={linkClass}>
            Privacy Policy
          </a>{" "}
          (exfct.com/privacy) and Cookie Notice, which are incorporated into these Legal Terms by reference. By using
          the Public Services, you acknowledge that personal information collected via the Public Services is processed
          in accordance with our Privacy Policy.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>14. COPYRIGHT &amp; INTELLECTUAL PROPERTY INFRINGEMENTS</SectionH2>
        <DocP>
          We respect the intellectual property rights of others. If you believe that any material available on or
          through the Public Services infringes upon any copyright or trademark you own or control, please notify our
          designated Legal Department immediately in writing at{" "}
          <a href="mailto:legal@exfct.com" className={linkClass}>
            legal@exfct.com
          </a>{" "}
          (with a copy by mail to CIVITAS GROUP LLC, Attn: Legal Department, 1501 Tulane Street, Houston, TX 77008)
          containing: (a) identification of the copyrighted work claimed to have been infringed; (b) identification of
          the allegedly infringing material and its URL; (c) your contact information; and (d) a statement under penalty
          of perjury that you are authorized to act on behalf of the rights owner.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>15. TERM AND TERMINATION</SectionH2>
        <DocP>
          These Legal Terms remain in full force and effect while you access or use the Public Services. Without
          limiting any other provision of these Legal Terms, we reserve the right, in our sole discretion and without
          notice or liability, to deny access to and use of the Public Services (including blocking specific IP
          addresses) to any person or entity for breach of these Legal Terms or applicable law.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>16. MODIFICATIONS AND INTERRUPTIONS</SectionH2>
        <DocP>
          We reserve the right to change, modify, or remove the contents of the Public Services at any time or for any
          reason at our sole discretion without notice. We do not guarantee that the Public Services will be available
          at all times and will not be liable for any downtime, modification, or discontinuance of the Public Services.
          (Availability SLAs for paid enterprise deployments are governed exclusively by an executed Service Level
          Addendum.)
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>17. EXPORT CONTROLS &amp; ECONOMIC SANCTIONS</SectionH2>
        <DocP>
          The Public Services and EXFCT software technology are subject to U.S. export control and economic sanctions
          laws, including the Export Administration Regulations (EAR) and regulations administered by the U.S.
          Department of the Treasury&apos;s Office of Foreign Assets Control (OFAC). You represent and warrant that you
          are not located in, organized under the laws of, or a resident of any embargoed country or territory, and are
          not listed on any U.S. government restricted-party list.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>18. GOVERNING LAW</SectionH2>
        <DocP>
          These Legal Terms and your use of the Public Services are governed by and construed in accordance with the
          internal laws of the State of Texas, without regard to its conflict-of-law principles. The United Nations
          Convention on Contracts for the International Sale of Goods does not apply.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>19. EXCLUSIVE VENUE &amp; DISPUTE RESOLUTION</SectionH2>
        <DocP>
          Any legal action, suit, or proceeding arising out of or relating to these Legal Terms or the Public Services
          shall be brought exclusively in the state courts located in Harris County, Texas, or the United States
          District Court for the Southern District of Texas (Houston Division). You and CIVITAS GROUP LLC irrevocably
          consent to the personal jurisdiction and exclusive venue of such courts and waive any objection based on
          inconvenient forum.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>20. CORRECTIONS</SectionH2>
        <DocP>
          There may be information on the Public Services that contains typographical errors, inaccuracies, or omissions
          relating to product descriptions, statutory summaries, or availability. We reserve the right to correct any
          errors and to update information at any time without prior notice.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>21. DISCLAIMER OF WARRANTIES</SectionH2>
        <DocP>
          EXCEPT AS EXPRESSLY WARRANTED IN AN EXECUTED MASTER SERVICES AGREEMENT, THE PUBLIC SERVICES ARE PROVIDED ON AN
          &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS. YOU AGREE THAT YOUR USE OF THE PUBLIC SERVICES IS AT
          YOUR SOLE RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, CIVITAS GROUP LLC DISCLAIMS ALL WARRANTIES, EXPRESS OR
          IMPLIED, IN CONNECTION WITH THE PUBLIC SERVICES, INCLUDING THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS
          FOR A PARTICULAR PURPOSE, TITLE, ACCURACY, AND NON-INFRINGEMENT.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>22. LIMITATIONS OF LIABILITY</SectionH2>
        <DocP>
          EXCEPT AS EXPRESSLY PROVIDED IN AN EXECUTED MASTER SERVICES AGREEMENT, IN NO EVENT WILL CIVITAS GROUP LLC,
          FYNYGRYF GROUP LLC, OR THEIR RESPECTIVE MANAGERS, OFFICERS, EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD
          PARTY FOR ANY INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST
          PROFIT, LOST REVENUE, OR LOSS OF DATA, ARISING FROM YOUR USE OF THE PUBLIC SERVICES, EVEN IF ADVISED OF THE
          POSSIBILITY OF SUCH DAMAGES. OUR TOTAL CUMULATIVE LIABILITY ARISING FROM OR RELATING TO THE PUBLIC SERVICES
          SHALL AT ALL TIMES BE LIMITED TO THE LESSER OF THE AMOUNT PAID BY YOU TO US FOR PUBLIC SERVICES DURING THE SIX
          (6) MONTH PERIOD PRIOR TO ANY CAUSE OF ACTION ARISING OR ONE HUNDRED U.S. DOLLARS ($100.00).
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>23. INDEMNIFICATION</SectionH2>
        <DocP>
          You agree to defend, indemnify, and hold harmless CIVITAS GROUP LLC, its parent and affiliates (including
          FYNYGRYF GROUP LLC), and their respective managers, officers, employees, and agents from and against any
          third-party claim, loss, damage, liability, or expense (including reasonable attorneys&apos; fees) arising out
          of or related to: (1) your use of the Public Services in violation of these Legal Terms; (2) your breach of
          your representations and warranties; or (3) your violation of applicable law or the rights of a third party.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>24. USER DATA &amp; ARCHITECTURAL ISOLATION</SectionH2>
        <DocP>
          For Public Services interactions, you are responsible for any data you transmit, and we assume no liability
          for loss of public form submissions.
        </DocP>
        <DocP>
          <Strong>Architectural Isolation of Enterprise Data:</Strong> By explicit architectural mandate, CIVITAS GROUP
          LLC isolates all paid EXFCT enterprise and partner sub-tenant traffic (VLT, Record, Clearance, and Tribunal)
          from public website systems. Customer inference payloads and sealed VLT records are partitioned per tenant,
          encrypted with dedicated KMS/HSM keys, governed exclusively by your executed MSA and Software DPA, and never
          utilized for AI model training.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>25. ELECTRONIC COMMUNICATIONS, TRANSACTIONS, AND SIGNATURES</SectionH2>
        <DocP>
          Visiting the Public Services, sending us emails, and completing online forms constitute electronic
          communications. You consent to receive electronic communications, and you agree that all agreements, notices,
          disclosures, and other communications we provide to you electronically satisfy any legal requirement that such
          communication be in writing. YOU HEREBY AGREE TO THE USE OF ELECTRONIC SIGNATURES, CONTRACTS, ORDERS, AND
          OTHER RECORDS, AND TO ELECTRONIC DELIVERY OF NOTICES, POLICIES, AND RECORDS OF TRANSACTIONS INITIATED OR
          COMPLETED BY US OR VIA THE PUBLIC SERVICES.
        </DocP>
      </section>

      <section className="space-y-4">
        <SectionH2>26. MISCELLANEOUS &amp; CONTACT US</SectionH2>
        <DocP>
          These Legal Terms, together with our Privacy Policy, Cookie Notice, Acceptable Use Policy, and Cancellation
          Policy, constitute the entire agreement between you and CIVITAS GROUP LLC regarding the Public Services. Our
          failure to exercise or enforce any right or provision shall not operate as a waiver. We may assign any or all
          of our rights and obligations to an affiliate or successor at any time. If any provision of these Legal Terms
          is determined to be unlawful, void, or unenforceable, that provision is severable and does not affect the
          validity of remaining provisions.
        </DocP>
        <DocP>
          To resolve a complaint regarding the Public Services or to receive further information, contact us at:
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
