"use client"
import Link from 'next/link'

interface AccessRailProps {
  style?: React.CSSProperties
  className?: string
}

// Fixed 72px right rail (desktop only): Access Ladder on top, VLT pulse line,
// Provenance Stack on the bottom. The `style`/`className` overrides let callers
// drive the quiet-conversion phase-in transition.
export default function AccessRail({ style, className = '' }: AccessRailProps) {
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
        {[
          { label: 'LOGIN', href: '/login' },
          { label: 'DEMO', href: '/demo' },
          { label: 'APPLY', href: '/vanguard' },
          { label: 'CONTACT', href: '/contact' },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="font-montserrat text-[10px] leading-none uppercase text-center transition-colors duration-200 text-[#f5f0e8]/60 hover:text-[#e6ce7e]"
            style={{ letterSpacing: '0.12em' }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* VLT Pulse - Static Line */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: '160px',
          bottom: '160px',
          width: '1px',
          background: 'rgba(230, 206, 126, 0.15)',
        }}
      />

      {/* Provenance Stack - Bottom */}
      <div className="mb-[16px] flex flex-col items-center gap-[3px]">
        <Link
          href="/privacy"
          className="font-montserrat text-[10px] leading-[1.25] uppercase text-center transition-colors duration-200 text-[#f5f0e8]/60 hover:text-[#e6ce7e]"
          style={{ letterSpacing: '0.12em' }}
        >
          PRIVACY
        </Link>
        <Link
          href="/terms"
          className="font-montserrat text-[10px] leading-[1.25] uppercase text-center transition-colors duration-200 text-[#f5f0e8]/60 hover:text-[#e6ce7e]"
          style={{ letterSpacing: '0.12em' }}
        >
          TERMS
        </Link>
        {/* Provenance Rule */}
        <div style={{ width: '32px', height: '1px', background: 'rgba(245, 240, 232, 0.35)', margin: '6px 0' }} />
        <span
          className="font-montserrat text-[10px] leading-[1.25] uppercase text-center"
          style={{ letterSpacing: '0.04em', color: 'rgba(245, 240, 232, 0.6)' }}
        >
          LLC CIVITAS &copy; 2026
        </span>
      </div>
    </div>
  )
}
