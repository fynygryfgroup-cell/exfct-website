"use client"
import Link from 'next/link'

export interface NavItem {
  label: string
  href: string
}

// Tiered institutional navigation (RFT-144). Primary verticals, a secondary
// support group, and the Vanguard call-to-action.
export const NAV_PRIMARY: NavItem[] = [
  { label: 'PRODUCT', href: '/product' },
  { label: 'ARCHITECTURE', href: '/architecture' },
  { label: 'DEPLOY', href: '/pricing' },
  { label: 'VERTICALS', href: '/verticals' },
  { label: 'ROADMAP', href: '/roadmap' },
]

export const NAV_SECONDARY: NavItem[] = [
  { label: 'COVERAGE', href: '/coverage' },
  { label: 'SUB-VAULTS', href: '/sub-vault' },
  { label: 'WHY RTFCT', href: '/why-rtfct' },
  { label: 'CONTACT', href: '/contact' },
]

export const VANGUARD_LINK: NavItem = { label: 'APPLY FOR VANGUARD', href: '/vanguard' }

// Flat list used by the mobile overlay nav.
export const NAV_FLAT: NavItem[] = [
  ...NAV_PRIMARY,
  ...NAV_SECONDARY,
  { label: 'VANGUARD', href: '/vanguard' },
]

function NavGroup({ items, activePath }: { items: NavItem[]; activePath: string }) {
  return (
    <ul className="space-y-[28px]">
      {items.map((item) => {
        const isActive = activePath === item.href
        return (
          <li key={item.label} className="relative">
            <Link
              href={item.href}
              className={`block font-montserrat text-[11px] tracking-[0.12em] uppercase ${isActive ? 'text-[#e6ce7e]' : 'text-prague-bone/60 hover:text-[#e6ce7e] transition-colors duration-200'}`}
              style={{ letterSpacing: '0.12em', fontWeight: 200 }}
            >
              {item.label}
            </Link>
            {isActive && <span className="absolute top-0 bottom-0 w-[2px] bg-[#e6ce7e]" style={{ right: '0px' }} aria-hidden="true" />}
          </li>
        )
      })}
    </ul>
  )
}

interface SovereignNavProps {
  activePath: string
  style?: React.CSSProperties
  className?: string
}

// Fixed 240px left rail (desktop only). The `style`/`className` overrides let
// callers drive the quiet-conversion slide-in transition.
export default function SovereignNav({ activePath, style, className = '' }: SovereignNavProps) {
  return (
    <div
      className={`fixed top-[96px] left-0 bottom-[120px] w-[240px] z-[99] hidden lg:block ${className}`}
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderRight: '1px solid rgba(255, 255, 255, 0.2)',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <nav className="pt-[48px] pl-[32px] pointer-events-auto">
        <NavGroup items={NAV_PRIMARY} activePath={activePath} />

        <div className="mt-[24px] mb-[24px] w-[40px] h-[1px]" style={{ backgroundColor: 'rgba(53, 86, 99, 0.25)' }} />

        <NavGroup items={NAV_SECONDARY} activePath={activePath} />

        <div className="mt-[24px] mb-[24px] w-[40px] h-[1px]" style={{ backgroundColor: 'rgba(53, 86, 99, 0.25)' }} />

        <Link
          href={VANGUARD_LINK.href}
          className="text-[10px] font-light tracking-[0.2em] uppercase text-[#c4a35a] hover:text-[#e6ce7e] transition-colors duration-200"
          style={{ letterSpacing: '0.2em', pointerEvents: 'auto' }}
        >
          {VANGUARD_LINK.label}
        </Link>
      </nav>
    </div>
  )
}
