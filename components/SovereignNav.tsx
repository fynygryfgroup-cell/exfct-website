"use client"
import { useState } from 'react'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import Wordmark from './Wordmark'

export const PREMIUM_GOLD = '#e6ce7e'  // resting text
export const BURNT_ORANGE = '#cc5500'  // hover / active

export interface NavChild {
  label: string
  href: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavChild[]
}

// Left-frame navigation (RTFCT audit): five text-only vertical buttons stacked
// up the left side. Clicking a button with children expands its sub-pages
// inline; a button without children navigates directly. Sub-page targets map to
// the closest existing routes/anchors on the site.
export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Jurisdictions',
    href: '/jurisdictions',
    children: [
      { label: 'United States', href: '/exposure' },
      { label: 'European Union', href: '/eu-coverage' },
      { label: 'Global Patchwork', href: '/jurisdictions' },
    ],
  },
  {
    label: 'Product',
    href: '/product',
    children: [
      { label: 'Sidecar Capture', href: '/product' },
      { label: 'Interceptor', href: '/interceptor' },
      { label: 'Architecture', href: '/architecture' },
    ],
  },
  { label: 'Roadmap', href: '/roadmap' },
  {
    label: 'Resources',
    href: '/resources',
    children: [
      { label: 'Architecture Deep-Dives', href: '/resources#architecture-deep-dives' },
      { label: 'Sector Briefs', href: '/resources#sector-briefs' },
      { label: 'Case Studies', href: '/resources#case-studies' },
      { label: 'White Papers', href: '/resources#white-papers' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export const isNavActive = (href: string, pathname: string) =>
  href === pathname || (href !== '/' && pathname.startsWith(`${href}/`))

interface SovereignNavProps {
  activePath: string
  className?: string
  style?: CSSProperties
}

// Fixed left frame — permanent (no hamburger). Wordmark at the top, five
// vertical accordion buttons beneath it.
export default function SovereignNav({ activePath, className = '', style }: SovereignNavProps) {
  // Auto-expand whichever top-level section the current route belongs to.
  const initial = NAV_ITEMS.find(
    (item) => isNavActive(item.href, activePath) || item.children?.some((c) => activePath.startsWith(c.href.split('#')[0]))
  )?.label ?? null
  const [expanded, setExpanded] = useState<string | null>(initial)

  return (
    <nav
      className={`relative w-full lg:fixed lg:top-0 lg:left-0 lg:bottom-0 z-[99] lg:w-[240px] flex flex-col ${className}`}
      aria-label="Primary"
      style={{ background: '#090909', borderRight: '1px solid rgba(230,206,126,0.2)', ...style }}
    >
      {/* Wordmark — top of the left frame, left-aligned, white. */}
      <Link href="/" aria-label="RTFCT home" className="block px-[24px] pt-[28px] pb-[24px]">
        <Wordmark color="#FFFFFF" style={{ fontSize: '2rem' }} />
      </Link>

      <ul className="flex flex-col overflow-y-auto px-[16px] pb-[24px]">
        {NAV_ITEMS.map((item) => {
          const hasChildren = !!item.children?.length
          const active = isNavActive(item.href, activePath)
          const isOpen = expanded === item.label
          return (
            <li key={item.label} className="flex flex-col">
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => setExpanded((cur) => (cur === item.label ? null : item.label))}
                  aria-expanded={isOpen}
                  className="rft-nav-button"
                  data-active={active || undefined}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className="rft-nav-button"
                  data-active={active || undefined}
                >
                  {item.label}
                </Link>
              )}

              {hasChildren && (
                <ul
                  className="flex flex-col overflow-hidden transition-all duration-300 ease-out"
                  style={{ maxHeight: isOpen ? `${item.children!.length * 44 + 8}px` : '0px' }}
                >
                  {item.children!.map((child) => (
                    <li key={child.label}>
                      <Link
                        href={child.href}
                        tabIndex={isOpen ? 0 : -1}
                        className="rft-subnav-link"
                        aria-current={activePath === child.href ? 'page' : undefined}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>

      <style dangerouslySetInnerHTML={{ __html: NAV_CSS }} />
    </nav>
  )
}

// Text-only buttons: Premium Gold on #090909, Burnt Orange on hover/active.
// Montserrat, ALL CAPS, 16px main / 13px sub, weight 400.
const NAV_CSS = `
.rft-nav-button{display:block;width:100%;text-align:left;background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:16px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#e6ce7e;padding:14px 8px;transition:color 200ms ease-in-out;text-decoration:none;}
.rft-nav-button:hover,.rft-nav-button:focus-visible,.rft-nav-button[data-active]{color:#cc5500;outline:none;}
.rft-subnav-link{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:13px;font-weight:400;text-transform:uppercase;letter-spacing:0.08em;color:#e6ce7e;opacity:0.75;padding:10px 8px 10px 24px;transition:color 200ms ease-in-out,opacity 200ms ease-in-out;text-decoration:none;}
.rft-subnav-link:hover,.rft-subnav-link:focus-visible,.rft-subnav-link[aria-current="page"]{color:#cc5500;opacity:1;outline:none;}
`
