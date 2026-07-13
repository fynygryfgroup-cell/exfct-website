"use client"
import type { CSSProperties } from 'react'
import Link from 'next/link'

interface AccessRailProps {
  className?: string
  style?: CSSProperties
}

// Contractual / legal navigation lives here per RFT-147 / RFT-152 — vertical
// text buttons, never in the left rail or the footer.
const LEGAL_LINKS: { label: string; href: string }[] = [
  { label: 'TERMS', href: '/terms' },
  { label: 'PRIVACY', href: '/privacy' },
  { label: 'MSA', href: '/msa' },
  { label: 'SLA', href: '/sla' },
  { label: 'CANCELLATION', href: '/cancellation' },
]

// Sovereign Access Rail (RFT-144) — the fixed 72px right rail. Stateless so it
// can also be phased in during the homepage quiet conversion (RFT-145).
export default function AccessRail({ className = '', style }: AccessRailProps) {
  return (
    <div
      className={`fixed top-[96px] right-0 bottom-[120px] w-[72px] z-[100] hidden lg:flex flex-col justify-between items-center ${className}`}
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
        padding: '0 12px',
        overflow: 'hidden',
        pointerEvents: 'auto',
        ...style,
      }}
    >
      {/* Access Ladder - Top */}
      <div className="mt-[16px] flex flex-col items-center gap-[12px]">
        <Link
          href="/login"
          className="font-montserrat text-[10px] leading-none uppercase text-center transition-colors duration-200 text-[#f5f0e8]/60 hover:text-[#e6ce7e]"
          style={{ letterSpacing: '0.12em' }}
        >
          LOGIN
        </Link>
      </div>

      {/* Legal Ladder - contractual navigation (vertical text buttons) */}
      <div className="flex flex-col items-center gap-[10px]">
        {LEGAL_LINKS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="font-montserrat text-[9px] leading-none uppercase text-center transition-colors duration-200 text-[#f5f0e8]/45 hover:text-[#e6ce7e]"
            style={{ letterSpacing: '0.1em', writingMode: 'vertical-rl' }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Provenance Stack - Bottom */}
      <div className="mb-[16px] flex flex-col items-center gap-[3px]">
        {/* Provenance Rule */}
        <div style={{ width: '32px', height: '1px', background: 'rgba(245, 240, 232, 0.35)', margin: '6px 0' }} />
        <span
          className="font-montserrat text-[10px] leading-[1.25] uppercase text-center"
          style={{ letterSpacing: '0.04em', color: 'rgba(245, 240, 232, 0.6)' }}
        >
          CIVITAS LLC &copy; 2026
        </span>
      </div>
    </div>
  )
}
