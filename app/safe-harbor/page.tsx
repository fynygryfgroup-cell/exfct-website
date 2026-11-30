import { PageBanner } from '@/components/templates'
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "The Safe Harbor — EXFCT",
  description:
    "The era of aspirational governance is over. EXFCT provides the cryptographic evidence substrate for structural AI compliance.",
}

const BODY = [
  'The window for experimental, unregulated enterprise AI has closed. With strict state-level intent, provenance, and transparency mandates now landing—specifically Colorado SB 26-189 (effective January 1, 2027), Texas TRAIGA, and California\u2019s AB 2013 and SB 942—the operational reality for artificial intelligence has shifted. In this new landscape, relying on "reasonable effort" is a highly vulnerable posture.',
  "Aspirational governance is insufficient. Employee handbooks, annual compliance training, and after-the-fact dashboard audits provide minimal utility during rigorous legal discovery. When transparency is legally mandated, a corporate policy is merely a suggestion that failed. You do not need better guidelines; you need structural architecture.",
  "EXFCT provides the rigorous infrastructure designed to support your compliance objectives. We are the cryptographic evidence substrate built to evaluate AI interactions at the architectural layer. By integrating your General Counsel's matrix directly into your technical perimeter, we supply the unalterable, 1,095-day evidentiary record designed for modern audit readiness. We provide the structural environment to support your team's compliance efforts.",
  "Lean into the psychological safety of a defined perimeter. When boundaries are structural, your teams are positioned to innovate with greater confidence.",
]

export default function SafeHarborPage(): JSX.Element {
  return (
    <main className="bg-prague-obsidian font-montserrat text-prague-bone">
      <PageBanner size="sub" eyebrow={"The Safe Harbor"} title={"The era of aspirational governance is over."} />
      <section className="px-8 lg:px-20 pt-16 text-center">
        <div className="mx-auto max-w-3xl [&_p]:mx-auto">
          <div className="space-y-6 max-w-3xl">
            {BODY.map((paragraph, i) => (
              <p key={i} className="text-prague-bone/70 leading-[1.7]">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-12">
            <Link href="/plans" className="prague-btn">
              <span className="a-btn-line" />
              Initialize Your Substrate
            </Link>
          </div>
        
        </div>
      </section>
    </main>
  )
}
