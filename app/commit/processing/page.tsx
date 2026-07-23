"use client"

import { useEffect, useState } from "react"

const ORANGE = "#CC5500"
const INACTIVE = "#1A1A1A"
// Destination after provisioning. The Connect backend (connect.rtfct.net/start,
// RFT-98) is not yet live, so default to the in-site success page and let a
// deployment point at Connect via env once it is deployed (RFT-159 AC #3).
const CONNECT_URL = process.env.NEXT_PUBLIC_CONNECT_START_URL || "/commit/success"

const STEPS = [
  "Invoice Generated",
  "Account Created",
  "Vault Initialized",
  "Interceptor Reserved",
  "Ready",
]

export default function ProcessingPage() {
  // active = number of completed dots (0..5)
  const [active, setActive] = useState(0)
  const [phase, setPhase] = useState<"provisioning" | "ready" | "timeout">("provisioning")

  useEffect(() => {
    // Advance one dot roughly every 2s (5 dots ≈ 10s to Ready).
    const timers: ReturnType<typeof setTimeout>[] = []
    STEPS.forEach((_, i) => {
      timers.push(setTimeout(() => setActive(i + 1), (i + 1) * 2000))
    })
    // Success at 10s.
    timers.push(setTimeout(() => setPhase("ready"), 10000))
    // Redirect 2s after Ready.
    timers.push(
      setTimeout(() => {
        window.location.href = CONNECT_URL
      }, 12000)
    )
    // Error/timeout guard at 30s (only fires if redirect never happened).
    timers.push(
      setTimeout(() => {
        setPhase((p) => (p === "ready" ? p : "timeout"))
      }, 30000)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <main className="min-h-full bg-[#050505] text-white font-montserrat flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-xl">
        {phase !== "timeout" ? (
          <>
            <h1 className="rtfct-display uppercase text-[clamp(1.75rem,4vw,2.75rem)] mb-4">
              {phase === "ready" ? "Ready." : "Your environment is provisioning."}
            </h1>
            <p className="text-sm text-[#F0F0F0]/70 mb-12">
              {phase === "ready"
                ? "Finalizing your commitment."
                : "This typically takes less than 10 seconds."}
            </p>

            <div className="flex items-center justify-center mb-12" style={{ gap: "16px" }}>
              {STEPS.map((label, i) => (
                <span
                  key={label}
                  aria-label={label}
                  title={label}
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: i < active ? ORANGE : INACTIVE,
                    transition: "background-color 0.3s ease",
                  }}
                />
              ))}
            </div>

            <a href={CONNECT_URL} className="text-sm underline" style={{ color: "#C9A227" }}>
              If you are not redirected, click here.
            </a>
          </>
        ) : (
          <>
            <h1 className="rtfct-display uppercase text-[clamp(1.5rem,4vw,2.5rem)] mb-4">
              Provisioning is taking longer than expected.
            </h1>
            <p className="text-sm text-[#F0F0F0]/70 mb-12">
              Your credentials will arrive by email. You may close this window.
            </p>
            <a href={CONNECT_URL} className="text-sm underline" style={{ color: "#C9A227" }}>
              Continue
            </a>
          </>
        )}
      </div>
    </main>
  )
}
