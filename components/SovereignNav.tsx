"use client"
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

export interface NavChild {
  label: string
  href: string
  /** PDF download (served by a route handler) rather than an in-app route. */
  download?: boolean
}

export interface NavItem {
  label: string
  href: string
  children: NavChild[]
}

// Left-frame system index. Seven entries, each a real route: HOME,
// JURISDICTIONS, PRODUCT, RESOURCES, HOW TO, PLANS, SUPERMENU. Entries with
// sub-pages open a flyout to the right of the rail. Words only, never icons.
export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    href: '/',
    children: [],
  },
  {
    label: 'Jurisdictions',
    href: '/jurisdictions',
    children: [
      { label: 'All Jurisdictions', href: '/jurisdictions' },
      { label: 'United States', href: '/jurisdictions/united-states' },
      { label: 'European Union', href: '/jurisdictions/european-union' },
      { label: 'United Kingdom', href: '/jurisdictions/united-kingdom' },
      { label: 'Global Patchwork', href: '/jurisdictions/global-patchwork' },
    ],
  },
  {
    label: 'Product',
    href: '/product',
    children: [
      { label: 'RTFCT', href: '/product/rtfct' },
      { label: 'VLT', href: '/product/vlt' },
      { label: 'Interceptor', href: '/product/interceptor' },
      { label: 'Vision', href: '/vision' },
      { label: 'Roadmap 2 — Boundary', href: '/product/roadmap-2-boundary' },
      { label: 'Roadmap 3 — Civitas Heart', href: '/product/roadmap-3-civitas-heart' },
      { label: 'White Label', href: '/product/white-label' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources',
    children: [
      { label: 'Whitepapers', href: '/resources/whitepapers' },
      { label: 'Industry', href: '/resources/industry' },
      { label: 'Blog', href: '/resources/blog' },
      { label: 'Webinars', href: '/resources/webinars' },
    ],
  },
  {
    label: 'How To',
    href: '/how-to/onboarding',
    children: [
      { label: 'Zero-Contact', href: '/zero-contact' },
      { label: 'Onboarding', href: '/how-to/onboarding' },
      { label: 'Portal', href: '/how-to/portal' },
      { label: 'Integration Path', href: '/how-to/integration-path' },
      { label: 'Civitas GaaS vs SaaS', href: '/how-to/civitas-gaas-vs-saas' },
      { label: 'Provisioning', href: '/how-to/provisioning' },
      { label: 'Sample MSA (PDF)', href: '/how-to/sample-msa', download: true },
      { label: 'Sample SLA (PDF)', href: '/how-to/sample-sla', download: true },
      { label: 'Sample WLA (PDF)', href: '/how-to/sample-wla', download: true },
    ],
  },
  {
    label: 'Plans',
    href: '/plans',
    children: [],
  },
  {
    label: 'SuperMenu',
    href: '/supermenu',
    children: [],
  },
]

export const isNavActive = (href: string, pathname: string) =>
  href === pathname || (href !== '/' && pathname.startsWith(`${href}/`))

const isSectionActive = (item: NavItem, pathname: string) =>
  isNavActive(item.href, pathname) ||
  item.children.some((c) => !c.download && isNavActive(c.href, pathname))

function SubLink({ child, activePath, onNavigate }: { child: NavChild; activePath: string; onNavigate?: () => void }) {
  if (child.download) {
    return (
      <a href={child.href} download className="rft-subnav-link" onClick={onNavigate}>
        {child.label}
      </a>
    )
  }
  return (
    <Link
      href={child.href}
      className="rft-subnav-link"
      aria-current={activePath === child.href ? 'page' : undefined}
      onClick={onNavigate}
    >
      {child.label}
    </Link>
  )
}

interface SovereignNavProps {
  activePath: string
  /** Mobile full-screen overlay controls (desktop ignores these). */
  mobileOpen?: boolean
  onMobileClose?: () => void
}

// Fixed left frame — a vertical system index between the top/bottom bars,
// dimensioned identically to the right utility rail. Entries with sub-pages
// open a flyout to the right of the button; the button itself dulls to 15%
// white while its flyout is open. On mobile the rail becomes a full-screen
// overlay where the index reads horizontally and expands inline.
export default function SovereignNav({ activePath, mobileOpen = false, onMobileClose }: SovereignNavProps) {
  const [openLabel, setOpenLabel] = useState<string | null>(null)
  const railRef = useRef<HTMLElement>(null)

  // The flyout collapses on an outside click, on Escape, or on navigation.
  useEffect(() => {
    if (!openLabel) return
    const onDown = (e: MouseEvent) => {
      if (!railRef.current?.contains(e.target as Node)) setOpenLabel(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenLabel(null)
    }
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [openLabel])

  useEffect(() => {
    setOpenLabel(null)
  }, [activePath])

  const index = (onNavigate?: () => void) => (
    <ul className="rft-index">
      {NAV_ITEMS.map((item) => {
        const active = isSectionActive(item, activePath)
        return (
          <li key={item.label} className="rft-index-item">
            <Link
              href={item.href}
              className="rft-index-link"
              data-active={active || undefined}
              aria-current={activePath === item.href ? 'page' : undefined}
              onClick={onNavigate}
            >
              {item.label}
            </Link>
            {active && item.children.length > 0 && (
              <ul className="rft-index-children">
                {item.children.map((child) => (
                  <li key={child.label}>
                    <SubLink child={child} activePath={activePath} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )

  return (
    <>
      {/* DESKTOP: vertical word-buttons, sub-pages in a flyout. */}
      <nav className="rft-leftrail rft-desktop-frame" aria-label="Primary" ref={railRef} style={{ background: '#050505' }}>
        {NAV_ITEMS.map((item) => {
          const open = openLabel === item.label
          return (
            <div key={item.label} className="rft-rail-slot">
              {item.children.length === 0 ? (
                <Link
                  href={item.href}
                  className="rft-rail-button"
                  data-active={isSectionActive(item, activePath) || undefined}
                  aria-current={activePath === item.href ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  type="button"
                  className="rft-rail-button"
                  data-active={isSectionActive(item, activePath) || undefined}
                  data-dulled={open || undefined}
                  aria-expanded={open}
                  onClick={() => setOpenLabel(open ? null : item.label)}
                >
                  {item.label}
                </button>
              )}

              {open && (
                <div className="rft-flyout" role="menu" aria-label={item.label} style={{ background: '#050505' }}>
                  <Link href={item.href} className="rft-flyout-head">
                    {item.label}
                  </Link>
                  {item.children.map((child) => (
                    <SubLink key={child.label} child={child} activePath={activePath} onNavigate={() => setOpenLabel(null)} />
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* MOBILE: full-screen overlay with the same index. */}
      <div
        className="rft-mobile-overlay"
        data-open={mobileOpen || undefined}
        style={{ background: '#050505' }}
        aria-hidden={!mobileOpen}
      >
        {mobileOpen && (
          <>
            <div className="rft-mobile-overlay-head">
              <span className="rft-drawer-title">Navigation</span>
              <button type="button" onClick={onMobileClose} aria-label="Close menu" className="rft-drawer-close">
                Close ✕
              </button>
            </div>
            {index(onMobileClose)}
          </>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: NAV_CSS }} />
    </>
  )
}

// #050505 rail, white 10px ALL-CAPS labels of uniform size, gold #C9A227
// active state, burnt-orange #cc5500 hover. Every edge is a 1px white hairline
// at 15% opacity. Words only — no icons.
const NAV_CSS = `
.rft-desktop-frame{display:none;}
@media (min-width:${FRAME.desktopMin}px){.rft-desktop-frame{display:block;}.rft-leftrail.rft-desktop-frame{display:flex;flex-direction:column;}}
.rft-leftrail{position:fixed;top:${FRAME.top}px;bottom:${FRAME.bottom}px;left:0;width:${FRAME.left}px;z-index:110;border-right:1px solid ${HAIRLINE};}
/* Both rails carve their height into the same number of slots, so a left
   button and a right button are exactly the same size. */
/* Definite height + min-height:0 — a percentage flex-basis alone lets the
   slot grow to its rotated content's intrinsic size and push the rest of the
   index off the bottom of the rail. */
.rft-rail-slot{flex:0 0 auto;height:calc(100% / ${FRAME.railSlots});min-height:0;position:relative;}
.rft-rail-button{width:100%;height:100%;background:transparent;border:0;border-bottom:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;text-decoration:none;writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;line-height:1;display:flex;align-items:center;justify-content:center;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-rail-button:hover,.rft-rail-button:focus-visible{color:#CC5500;outline:none;}
/* Rotated 180deg, so border-left renders on the visual right edge of the rail. */
.rft-rail-button[data-active]{color:#C9A227;background:#0A0A1A;border-left:2px solid #C9A227;}
.rft-rail-button[data-dulled]{color:rgba(255,255,255,0.15);}
.rft-flyout{position:absolute;top:0;left:100%;min-width:220px;z-index:120;border:1px solid ${HAIRLINE};display:flex;flex-direction:column;}
.rft-flyout-head{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#C9A227;text-decoration:none;padding:12px 18px;border-bottom:1px solid ${HAIRLINE};transition:color 200ms ease-in-out;}
.rft-flyout-head:hover,.rft-flyout-head:focus-visible{color:#CC5500;outline:none;}
.rft-flyout .rft-subnav-link{padding:10px 18px;border-bottom:0.5px solid ${HAIRLINE};opacity:1;}
.rft-flyout .rft-subnav-link:last-child{border-bottom:0;}
.rft-index{display:flex;flex-direction:column;margin:0;padding:0;list-style:none;}
.rft-index-item{border-bottom:1px solid ${HAIRLINE};}
.rft-index-link{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;text-decoration:none;padding:18px 20px;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-index-link:hover,.rft-index-link:focus-visible{color:#CC5500;outline:none;}
.rft-index-link[data-active]{color:#C9A227;background:#0A0A1A;box-shadow:inset 2px 0 0 #C9A227;}
.rft-index-children{list-style:none;margin:0;padding:0 0 12px 0;border-top:1px solid ${HAIRLINE};}
.rft-drawer-title{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:18px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;}
.rft-drawer-close{background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;transition:color 200ms ease-in-out;}
.rft-drawer-close:hover,.rft-drawer-close:focus-visible{color:#C9A227;outline:none;}
.rft-subnav-link{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;padding:12px 20px 12px 32px;transition:color 200ms ease-in-out;text-decoration:none;opacity:0.8;}
.rft-subnav-link:hover,.rft-subnav-link:focus-visible,.rft-subnav-link[aria-current="page"]{color:#CC5500;opacity:1;outline:none;}
.rft-mobile-overlay{position:fixed;inset:${FRAME.top}px 0 ${FRAME.bottomMobile}px 0;z-index:130;overflow-y:auto;padding:24px 0 48px;transform:translateX(-100%);transition:transform 300ms ease-out;visibility:hidden;}
.rft-mobile-overlay[data-open]{transform:translateX(0);visibility:visible;}
.rft-mobile-overlay-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;padding:0 20px;}
@media (min-width:${FRAME.desktopMin}px){.rft-mobile-overlay{display:none;}}
`
