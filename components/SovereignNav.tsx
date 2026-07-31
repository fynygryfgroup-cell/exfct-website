"use client"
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

// Left-frame system index (240px rail). Five entries, each a real route:
// HOME, PRODUCT, RESOURCES, HOW TO, SUPERMENU. The active entry is
// highlighted and expands its sub-pages inline — no slide-out drawer.
// Words only, never icons.
export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    href: '/',
    children: [],
  },
  {
    label: 'Product',
    href: '/product',
    children: [
      { label: 'RTFCT', href: '/product/rtfct' },
      { label: 'VLT', href: '/product/vlt' },
      { label: 'Interceptor', href: '/product/interceptor' },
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
      { label: 'Case Studies', href: '/resources/case-studies' },
      { label: 'Blog', href: '/resources/blog' },
      { label: 'Webinars', href: '/resources/webinars' },
    ],
  },
  {
    label: 'How To',
    href: '/how-to/onboarding',
    children: [
      { label: 'Onboarding', href: '/how-to/onboarding' },
      { label: 'Portal', href: '/how-to/portal' },
      { label: 'Integration Path', href: '/how-to/integration-path' },
      { label: 'Civitas GaaS vs SaaS', href: '/how-to/civitas-gaas-vs-saas' },
      { label: 'Sample MSA (PDF)', href: '/how-to/sample-msa', download: true },
      { label: 'Sample SLA (PDF)', href: '/how-to/sample-sla', download: true },
    ],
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

// Fixed left frame — a 240px system index between the top/bottom bars,
// treated vertically like the right utility rail: each entry is a rotated
// word-button of equal height. On mobile it becomes a full-screen overlay
// where the index reads horizontally and the active section expands inline.
export default function SovereignNav({ activePath, mobileOpen = false, onMobileClose }: SovereignNavProps) {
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
      {/* DESKTOP: 240px system index rail, vertical word-buttons. */}
      <nav className="rft-leftrail rft-desktop-frame" aria-label="Primary" style={{ background: '#050505' }}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="rft-rail-button"
            data-active={isSectionActive(item, activePath) || undefined}
            aria-current={activePath === item.href ? 'page' : undefined}
          >
            {item.label}
          </Link>
        ))}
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
.rft-rail-button{flex:1 1 0;width:100%;background:transparent;border:0;border-bottom:1px solid ${HAIRLINE};font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;text-decoration:none;writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;line-height:1;display:flex;align-items:center;justify-content:center;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-rail-button:first-child{border-top:0;}
.rft-rail-button:last-child{border-bottom:0;}
.rft-rail-button:hover,.rft-rail-button:focus-visible{color:#CC5500;outline:none;}
/* Rotated 180deg, so border-left renders on the visual right edge of the rail. */
.rft-rail-button[data-active]{color:#C9A227;background:#0A0A1A;border-left:2px solid #C9A227;}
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
