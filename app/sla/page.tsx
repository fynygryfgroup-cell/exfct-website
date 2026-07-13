import type { Metadata } from "next"
import { LegalArticle, createLegalPrimitives } from "@/components/legal/LegalDoc"

export const metadata: Metadata = {
  title: "Service Level Agreement (Draft) — RTFCT",
  description:
    "Draft Service Level Agreement for CIVITAS LLC (doing business as RTFCT). Placeholder pending legal review.",
}

export default function SlaPage(): JSX.Element {
  const p = createLegalPrimitives("Draft — pending legal review")
  const { DocTitle, LastUpdatedLine, RadicalWrap, RadicalH2, SectionH2, DocP, Strong, Hr } = p

  return (
    <LegalArticle>
      <DocTitle>Service Level Agreement</DocTitle>
      <LastUpdatedLine />

      <RadicalWrap>
        <RadicalH2>Draft document</RadicalH2>
        <DocP>
          <Strong>This Service Level Agreement (SLA) is a draft placeholder.</Strong> The
          commitments below outline the intended structure of RTFCT&apos;s service
          levels and are not yet contractually binding. Final terms will be
          published following legal review. For current contractual commitments,
          refer to the{" "}
          <a className={p.linkClass} href="/msa">
            Master Services Agreement
          </a>{" "}
          and{" "}
          <a className={p.linkClass} href="/terms">
            Terms of Service
          </a>
          .
        </DocP>
      </RadicalWrap>

      <Hr />

      <SectionH2>1. Availability</SectionH2>
      <DocP>
        Target monthly uptime for the RTFCT evidence substrate and Verified
        Ledger Technology (VLT) recording services. Specific percentages,
        measurement windows, and exclusions will be defined here.
      </DocP>

      <SectionH2>2. Support Response</SectionH2>
      <DocP>
        Target response times by severity tier (Critical, High, Standard) and by
        subscription tier. Escalation paths and coverage hours will be defined
        here.
      </DocP>

      <SectionH2>3. Service Credits</SectionH2>
      <DocP>
        Remedies available where availability or response targets are not met,
        including the credit schedule and the process for requesting credits,
        will be defined here.
      </DocP>

      <SectionH2>4. Exclusions</SectionH2>
      <DocP>
        Scheduled maintenance, force majeure, and customer-caused conditions that
        are excluded from SLA measurement will be defined here.
      </DocP>

      <Hr />

      <DocP>
        Questions about service levels prior to publication of the final SLA may
        be directed via the{" "}
        <a className={p.linkClass} href="/contact">
          contact page
        </a>
        .
      </DocP>
    </LegalArticle>
  )
}
