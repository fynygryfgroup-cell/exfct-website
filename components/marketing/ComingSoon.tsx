import Link from "next/link"

interface ComingSoonProps {
  eyebrow: string
  title: string
  description: string
  /** Optional list of regulatory / scope tags shown as a meta line. */
  tags?: string[]
  /** Label for the non-live status badge (e.g. "PENDING", "PRE-ORDER"). */
  status?: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

/**
 * Shared placeholder for routes that are linked from the institutional
 * navigation but whose full build is pending a dedicated ticket. Keeps the
 * void aesthetic and Bronze hierarchy so stub routes never 404.
 */
export default function ComingSoon({
  eyebrow,
  title,
  description,
  tags,
  status = "PENDING",
  primaryCta = { label: "Apply for Vanguard →", href: "/vanguard" },
  secondaryCta = { label: "Contact Us", href: "/contact" },
}: ComingSoonProps): JSX.Element {
  return (
    <main className="bg-prague-obsidian font-montserrat text-prague-bone">
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-8 lg:px-20 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6 flex items-center justify-center gap-3">
            <p
              className="text-[#c4a35a] font-montserrat text-sm tracking-[0.2em] uppercase"
              style={{ fontWeight: 300 }}
            >
              {eyebrow}
            </p>
            <span
              className="inline-flex items-center border border-[#a0906a] px-2 py-[2px] text-[9px] uppercase text-[#a0906a]"
              style={{ fontWeight: 500, letterSpacing: "0.1em" }}
            >
              {status}
            </span>
          </div>
          <h1 className="font-montserrat text-4xl lg:text-5xl font-light mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-prague-bone/70 leading-[1.7] mb-8">{description}</p>
          {tags && tags.length > 0 && (
            <p
              className="text-[#a0906a] text-xs uppercase tracking-[0.12em] mb-10"
              style={{ fontWeight: 300 }}
            >
              {tags.join("  ·  ")}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={primaryCta.href}
              className="inline-block border border-prague-gold bg-transparent px-10 py-4 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-gold transition-colors duration-300 hover:bg-prague-gold/5"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={secondaryCta.href}
              className="inline-block border border-prague-slate/50 bg-transparent px-10 py-4 font-montserrat text-sm font-light uppercase tracking-[0.15em] text-prague-bone/70 transition-colors duration-300 hover:text-prague-bone"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
