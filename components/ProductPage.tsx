"use client"

import { useState } from "react"
import Link from "next/link"

const GOLD = "#C9A227"
const ORANGE = "#CC5500"

export type ProductCTA =
  | { kind: "link"; label: string; href: string; primary?: boolean }
  | { kind: "preorder"; label: string; code: string }
  | { kind: "notify"; label: string; product: string; thanks: string }

export interface ProductPageProps {
  subtitle: string
  /** Optional PRE-ORDER / ROADMAP status label (burnt orange). */
  statusLabel?: string
  body: string
  ctas: ProductCTA[]
}

// Canonical product split-screen (spec §IV): text left, abstract hero right.
// Stacks vertically (image above text) on mobile.
export default function ProductPage({ subtitle, statusLabel, body, ctas }: ProductPageProps) {
  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat">
      <div className="flex flex-col-reverse lg:flex-row min-h-[calc(100vh-216px)]">
        {/* LEFT — text */}
        <div className="lg:w-1/2 flex items-center px-6 lg:px-16 py-12 lg:py-0">
          <div className="max-w-xl">
            <p className="text-[13px] uppercase tracking-[0.2em] mb-3" style={{ color: GOLD }}>
              {subtitle}
            </p>
            {statusLabel && (
              <p className="text-[12px] uppercase tracking-[0.15em] mb-6" style={{ color: ORANGE }}>
                {statusLabel}
              </p>
            )}
            <p className="text-lg text-[#F0F0F0]/85 leading-relaxed mb-10">{body}</p>
            <div className="flex flex-wrap gap-4">
              {ctas.map((cta) => (
                <ProductCTAButton key={cta.label} cta={cta} />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — abstract hero visual (one burnt-orange spark). */}
        <div className="lg:w-1/2 relative overflow-hidden min-h-[240px]" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 120% at 70% 30%, rgba(201,162,39,0.18) 0%, rgba(5,5,5,0.9) 55%, #050505 100%)",
            }}
          />
          <div
            className="absolute"
            style={{
              top: "38%",
              left: "58%",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: ORANGE,
              boxShadow: `0 0 24px 6px ${ORANGE}`,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(115deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 26px)",
            }}
          />
        </div>
      </div>
    </main>
  )
}

function ProductCTAButton({ cta }: { cta: ProductCTA }) {
  const [state, setState] = useState<"idle" | "done">("idle")
  const [email, setEmail] = useState("")
  const [open, setOpen] = useState(false)

  if (cta.kind === "link") {
    return (
      <Link
        href={cta.href}
        className="inline-block px-7 py-3 text-[13px] uppercase tracking-[0.05em]"
        style={
          cta.primary
            ? { background: GOLD, color: "#050505" }
            : { border: `1px solid ${GOLD}`, color: GOLD }
        }
      >
        {cta.label}
      </Link>
    )
  }

  if (cta.kind === "preorder") {
    const code = cta.code
    async function preorder() {
      const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
      if (webhook) {
        try {
          await fetch(`${webhook}/interceptor-preorder`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ plan_code: code, amount: 0, timestamp: new Date().toISOString() }),
          })
        } catch {
          /* optimistic */
        }
      }
      setState("done")
    }
    return state === "done" ? (
      <p className="text-sm" style={{ color: ORANGE }}>
        Interceptor reserved. You are in the activation queue. No charge until go-live.
      </p>
    ) : (
      <button
        type="button"
        onClick={preorder}
        className="inline-block px-7 py-3 text-[13px] uppercase tracking-[0.05em]"
        style={{ background: GOLD, color: "#050505" }}
      >
        {cta.label}
      </button>
    )
  }

  // notify (email capture)
  const product = cta.product
  const thanks = cta.thanks
  async function notify(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(`${webhook}/product-waitlist`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, product, timestamp: new Date().toISOString() }),
        })
      } catch {
        /* optimistic */
      }
    }
    setState("done")
  }

  if (state === "done") {
    return <p className="text-sm" style={{ color: GOLD }}>{thanks}</p>
  }

  return open ? (
    <form onSubmit={notify} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input
        type="email"
        required
        placeholder="Work email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-4 py-3 bg-transparent text-white text-sm"
        style={{ border: "1px solid #1A1A1A" }}
      />
      <button type="submit" className="px-6 py-3 text-[12px] uppercase tracking-[0.05em]" style={{ background: GOLD, color: "#050505" }}>
        {cta.label}
      </button>
    </form>
  ) : (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="inline-block px-7 py-3 text-[13px] uppercase tracking-[0.05em]"
      style={{ background: GOLD, color: "#050505" }}
    >
      {cta.label}
    </button>
  )
}
