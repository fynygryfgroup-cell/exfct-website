import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Sign In — RTFCT",
  description: "Access to the RTFCT substrate is currently limited to the Vanguard Cohort.",
}

export default function LoginPage(): JSX.Element {
  return (
    <main className="bg-prague-obsidian font-montserrat text-prague-bone">
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20 text-center">
        <div className="max-w-xl mx-auto">
          <p className="text-prague-gold font-montserrat text-sm tracking-[0.2em] uppercase mb-6">
            Sovereign Access
          </p>
          <h1 className="font-montserrat text-4xl lg:text-5xl font-light mb-6 leading-tight">
            Access is Vanguard-only
          </h1>
          <p className="text-prague-bone/70 leading-[1.7] mb-4">
            RTFCT is not yet open for general sign-in. Single sign-on to the sovereign portal is
            provisioned exclusively for members of the Vanguard Cohort during the current phase.
          </p>
          <p className="text-prague-bone/70 leading-[1.7] mb-10">
            If your organization has been provisioned, your onboarding contact will supply your
            direct portal credentials. Otherwise, apply for Vanguard access below.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/vanguard"
              className="inline-block border border-prague-gold bg-transparent px-10 py-4 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5"
            >
              Apply for Vanguard →
            </Link>
            <Link
              href="/contact"
              className="inline-block border border-prague-slate/50 bg-transparent px-10 py-4 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-bone/70 transition-colors duration-300 hover:text-prague-bone"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
