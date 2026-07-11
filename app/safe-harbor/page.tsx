import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "The Safe Harbor — RTFCT",
  description:
    "The era of aspirational governance is over. RTFCT provides the cryptographic evidence substrate for structural AI compliance.",
}

const BODY = [
  'The window for experimental, unregulated enterprise AI has closed. With the activation of strict state-level intent, provenance, and transparency mandates—specifically Colorado SB 24-205, Texas TRAIGA, and California\u2019s AB 2013 and SB 942—the operational reality for artificial intelligence has shifted. In this new landscape, relying on "reasonable effort" is a highly vulnerable posture.',
  "Aspirational governance is insufficient. Employee handbooks, annual compliance training, and after-the-fact dashboard audits provide minimal utility during rigorous legal discovery. When transparency is legally mandated, a corporate policy is merely a suggestion that failed. You do not need better guidelines; you need structural architecture.",
  "RTFCT provides the rigorous infrastructure designed to support your compliance objectives. We are the cryptographic evidence substrate built to evaluate AI interactions at the architectural layer. By integrating your General Counsel's matrix directly into your technical perimeter, we supply the unalterable, 1,095-day evidentiary record designed for modern audit readiness. We provide the structural environment to support your team's compliance efforts.",
  "Lean into the psychological safety of a defined perimeter. When boundaries are structural, your teams are positioned to innovate with greater confidence.",
]

export default function SafeHarborPage(): JSX.Element {
  return (
    <main className="bg-prague-obsidian font-montserrat text-prague-bone">
      <section className="min-h-[60vh] flex flex-col justify-center px-8 lg:px-20 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <p className="text-prague-gold font-montserrat text-sm tracking-[0.2em] uppercase mb-6">
            The Safe Harbor
          </p>
          <h1 className="font-montserrat text-4xl lg:text-6xl font-light mb-10 leading-tight">
            The era of aspirational governance is over.
          </h1>
          <div className="space-y-6 max-w-3xl">
            {BODY.map((paragraph, i) => (
              <p key={i} className="text-prague-bone/70 leading-[1.7]">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/pricing"
              className="inline-block border border-prague-gold bg-transparent px-10 py-4 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5"
            >
              Initialize Your Substrate →
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
