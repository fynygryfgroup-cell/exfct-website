"use client"
import { useState } from 'react'
import Link from 'next/link'

export const PREMIUM_GOLD = '#C9A227'  // resting label
export const BURNT_ORANGE = '#cc5500'  // hover / active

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

// Left-frame navigation (RTFCT audit): five text-only vertical word-buttons
// stacked up the 50px strip. Every sub-page is a real dedicated route — no
// anchors. Words only, never icons.
export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Jurisdictions',
    href: '/jurisdictions',
    children: [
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
      { label: 'Roadmap 2 — Boundary', href: '/product/roadmap-2-boundary' },
      { label: 'Roadmap 3 — Civitas Heart', href: '/product/roadmap-3-civitas-heart' },
      { label: 'White Label', href: '/product/white-label' },
    ],
  },
  {
    label: 'Roadmap',
    href: '/roadmap',
    children: [
      { label: '2026', href: '/roadmap/2026' },
      { label: '2027', href: '/roadmap/2027' },
      { label: 'Past Milestones', href: '/roadmap/past-milestones' },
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
]

export const isNavActive = (href: string, pathname: string) =>
  href === pathname || (href !== '/' && pathname.startsWith(`${href}/`))

const sectionOf = (activePath: string) =>
  NAV_ITEMS.find(
    (item) =>
      isNavActive(item.href, activePath) ||
      item.children.some((c) => !c.download && (c.href === activePath || activePath.startsWith(`${c.href}/`)))
  )?.label ?? null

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

// Fixed left frame — 50px vertical word-strip between the top/bottom bars, plus
// a slide-out drawer of sub-pages. On mobile it becomes a full-screen overlay.
export default function SovereignNav({ activePath, mobileOpen = false, onMobileClose }: SovereignNavProps) {
  const [openSection, setOpenSection] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(() => sectionOf(activePath))

  const active = NAV_ITEMS.find((i) => i.label === openSection) ?? null

  return (
    <>
      {/* DESKTOP: 50px vertical strip. */}
      <nav className="rft-leftstrip rft-desktop-frame" aria-label="Primary" style={{ background: '#050505' }}>
        {NAV_ITEMS.map((item) => {
          const isOpen = openSection === item.label
          const isActive = isNavActive(item.href, activePath) || item.children.some((c) => !c.download && activePath.startsWith(c.href))
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setOpenSection((cur) => (cur === item.label ? null : item.label))}
              aria-expanded={isOpen}
              className="rft-strip-button"
              data-active={isOpen || isActive || undefined}
              data-current={isActive || undefined}
            >
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* DESKTOP: section drawer, slides out to the right of the strip. */}
      <div
        className="rft-leftdrawer rft-desktop-frame"
        data-open={active ? true : undefined}
        style={{ transform: active ? 'translateX(0)' : 'translateX(-100%)', background: '#050505' }}
        aria-hidden={!active}
      >
        {active && (
          <div className="rft-leftdrawer-inner">
            <div className="flex items-center justify-between mb-8">
              <h2 className="rft-drawer-title">{active.label}</h2>
              <button type="button" onClick={() => setOpenSection(null)} aria-label="Close menu" className="rft-drawer-close">
                Close ✕
              </button>
            </div>
            <ul className="flex flex-col">
              {active.children.map((child) => (
                <li key={child.label}>
                  <SubLink child={child} activePath={activePath} onNavigate={() => setOpenSection(null)} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* MOBILE: full-screen overlay with a vertical accordion. */}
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
        <ul className="flex flex-col">
          {NAV_ITEMS.map((item) => {
            const expanded = mobileExpanded === item.label
            return (
              <li key={item.label} className="flex flex-col border-b" style={{ borderColor: 'rgba(201,162,39,0.15)' }}>
                <button
                  type="button"
                  onClick={() => setMobileExpanded((cur) => (cur === item.label ? null : item.label))}
                  aria-expanded={expanded}
                  className="rft-mobile-button"
                  data-active={expanded || undefined}
                >
                  {item.label}
                </button>
                <ul
                  className="flex flex-col overflow-hidden transition-all duration-300 ease-out"
                  style={{ maxHeight: expanded ? `${item.children.length * 48 + 8}px` : '0px' }}
                >
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <SubLink child={child} activePath={activePath} onNavigate={onMobileClose} />
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
        </>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: NAV_CSS }} />
    </>
  )
}

// #050505 strip, gold #C9A227 labels, burnt-orange #cc5500 hover/active, white
// drawer text. Montserrat, ALL CAPS, weight 400. Words only — no icons.
const NAV_CSS = `
.rft-desktop-frame{display:none;}
@media (min-width:1024px){.rft-desktop-frame{display:block;}.rft-leftstrip.rft-desktop-frame{display:flex;}}
.rft-leftstrip{position:fixed;top:96px;bottom:120px;left:0;width:50px;z-index:110;flex-direction:column;border-right:1px solid rgba(201,162,39,0.2);animation:rftFrameLeft 600ms cubic-bezier(0.4,0,0.2,1) 400ms both;}
@keyframes rftFrameLeft{from{opacity:0;transform:translateX(-50px);}to{opacity:1;transform:translateX(0);}}
@media (prefers-reduced-motion:reduce){.rft-leftstrip{animation:none;}}
.rft-strip-button{flex:1 1 0;width:100%;background:transparent;border:1px solid rgba(201,162,39,0.3);cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:12px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#C9A227;writing-mode:vertical-rl;transform:rotate(180deg);line-height:1;transition:color 200ms ease-in-out,background-color 200ms ease-in-out,border-color 200ms ease-in-out;display:flex;align-items:center;justify-content:center;}
.rft-strip-button:hover,.rft-strip-button:focus-visible,.rft-strip-button[data-active]{color:#CC5500;border-color:rgba(204,85,0,0.6);outline:none;}
/* Active page: 2px left border in burnt orange (spec II left-nav).
   The strip button is rotated 180deg, so border-right renders on the visual
   left edge of the strip. */
.rft-strip-button[data-current]{border-right:2px solid #CC5500;color:#CC5500;}
.rft-leftdrawer{position:fixed;top:96px;bottom:120px;left:50px;width:320px;z-index:109;border-right:1px solid rgba(201,162,39,0.25);box-shadow:16px 0 40px rgba(0,0,0,0.5);transition:transform 300ms ease-out;overflow-y:auto;pointer-events:none;}
.rft-leftdrawer[data-open]{pointer-events:auto;}
.rft-leftdrawer-inner{padding:32px 28px;}
.rft-drawer-title{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:18px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;}
.rft-drawer-close{background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#C9A227;transition:color 200ms ease-in-out;}
.rft-drawer-close:hover,.rft-drawer-close:focus-visible{color:#cc5500;outline:none;}
.rft-subnav-link{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:14px;font-weight:400;text-transform:uppercase;letter-spacing:0.08em;color:#FFFFFF;padding:12px 4px;transition:color 200ms ease-in-out;text-decoration:none;}
.rft-subnav-link:hover,.rft-subnav-link:focus-visible,.rft-subnav-link[aria-current="page"]{color:#cc5500;outline:none;}
.rft-mobile-overlay{position:fixed;inset:96px 0 64px 0;z-index:130;overflow-y:auto;padding:24px 24px 48px;transform:translateX(-100%);transition:transform 300ms ease-out;visibility:hidden;}
.rft-mobile-overlay[data-open]{transform:translateX(0);visibility:visible;}
.rft-mobile-overlay-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;}
.rft-mobile-button{width:100%;text-align:left;background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:18px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#C9A227;padding:18px 4px;transition:color 200ms ease-in-out;}
.rft-mobile-button:hover,.rft-mobile-button:focus-visible,.rft-mobile-button[data-active]{color:#cc5500;outline:none;}
@media (min-width:1024px){.rft-mobile-overlay{display:none;}}
`
