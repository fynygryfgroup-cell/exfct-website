"use client"
import type { CSSProperties } from 'react'
import Link from 'next/link'

// Bronze Hierarchy (RFT-143) — no Slate text on nav links.
export const PREMIUM_GOLD = '#e6ce7e'  // hover / active
export const DEEP_BRONZE = '#a0906a'   // headers + resting links

export interface NavItem {
  label: string
  href: string
}

// Informational navigation only (RFT-152). Legal / contractual links live in
// the right-side AccessRail; there are no legal links in the left rail.
export const NAV_ITEMS: NavItem[] = [
  { label: 'Products', href: '/product' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Interceptor', href: '/interceptor' },
  { label: 'Vanguard', href: '/vanguard' },
  { label: 'About', href: '/why-rtfct' },
  { label: 'Contact', href: '/contact' },
]

export const isNavActive = (href: string, pathname: string) =>
  href === pathname || (href !== '/' && pathname.startsWith(`${href}/`))

interface SovereignNavProps {
  activePath: string
  className?: string
  style?: CSSProperties
}

// Institutional left rail (RFT-144, RFT-152). Horizontal text buttons only —
// no icons, no accordions — balancing the vertical buttons on the right rail.
export default function SovereignNav({ activePath, className = '', style }: SovereignNavProps) {
  return (
    <div
      className={`fixed top-[96px] left-0 bottom-[120px] z-[99] hidden lg:block w-[280px] ${className}`}
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderRight: '1px solid rgba(255, 255, 255, 0.2)',
        ...style,
      }}
    >
      <nav className="flex h-full flex-col gap-[10px] overflow-y-auto px-[24px] pt-[28px] pb-[24px]">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(item.href, activePath)
          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`block w-full border px-[18px] py-[11px] text-left font-montserrat text-[13px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                active
                  ? 'border-[#e6ce7e] text-[#e6ce7e]'
                  : 'border-[rgba(230,206,126,0.25)] text-[#c4a35a] hover:border-[#e6ce7e] hover:text-[#e6ce7e]'
              }`}
              style={{ fontWeight: 400, letterSpacing: '0.12em' }}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
