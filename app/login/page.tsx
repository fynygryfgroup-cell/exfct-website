import { PageBanner } from '@/components/templates'
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Sign In — EXFCT",
  description: "Sign in to the EXFCT control plane, or apply for a Founder Pass.",
}

export default function LoginPage(): JSX.Element {
  return (
    <main className="bg-prague-obsidian font-montserrat text-prague-bone">
      <PageBanner size="info" eyebrow={"Sign In"} title={"Sign in to EXFCT"} />
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20 text-center">
        <div className="max-w-xl mx-auto">
          
          
          <p className="mx-auto text-center text-prague-bone/70 leading-[1.7] mb-4">
            Single sign-on to the EXFCT control plane is provisioned for licensed operators to
            manage vaults, policy waves, and evidentiary exports.
          </p>
          <p className="text-prague-bone/70 leading-[1.7] mb-10">
            If your organization has been provisioned, your onboarding contact will supply your
            credentials. Building for the future? Apply for a Founder Pass below.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/founders-pass" className="prague-btn">
              <span className="a-btn-line" />
              Apply for Founder Pass
            </Link>
            <Link href="/plans" className="prague-btn-bone">
              <span className="a-btn-line" />
              See Plans
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
