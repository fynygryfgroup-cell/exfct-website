import type { ReactNode } from "react"
import { MSA_V26_MASTER_TEXT_EXCERPT } from "./msa-v26-master"

const SECTION_HEADERS = new Set([
  "SERVICES & SOVEREIGN DOCTRINE",
  "NEUTRAL STORAGE & ZERO-TELEMETRY",
  "SECURITY & INCIDENT RESPONSE",
  "FEES & PAYMENT",
  "TERM & TERMINATION",
  "INDEMNIFICATION",
  "LIMITATION OF LIABILITY",
  "CONFIDENTIALITY",
  "GENERAL PROVISIONS",
])

/**
 * Renders the canonical MSA v2.6 excerpt in Prague Architecture (Montserrat)
 * styling. Title, section headers, and clauses are derived from the master
 * text so the document stays a single source of truth.
 */
export function MsaDocument(): JSX.Element {
  const nodes: ReactNode[] = []
  const lines = MSA_V26_MASTER_TEXT_EXCERPT.split("\n")
  let ki = 0

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue

    if (line.startsWith("CIVITAS LLC MASTER SERVICES AGREEMENT")) {
      nodes.push(
        <h1
          key={`l-${ki++}`}
          className="font-montserrat text-2xl font-light uppercase leading-tight tracking-[0.04em] text-prague-bone md:text-3xl"
        >
          {line}
        </h1>,
      )
      continue
    }

    if (SECTION_HEADERS.has(line)) {
      nodes.push(
        <h2
          key={`l-${ki++}`}
          className="mt-10 border-t border-prague-gold/30 pt-5 font-montserrat text-[0.6875rem] font-normal uppercase tracking-[0.24em] text-prague-gold"
        >
          {line}
        </h2>,
      )
      continue
    }

    nodes.push(
      <p key={`l-${ki++}`} className="mt-4 leading-relaxed text-prague-bone/80 first:mt-0">
        {line}
      </p>,
    )
  }

  return <div>{nodes}</div>
}
