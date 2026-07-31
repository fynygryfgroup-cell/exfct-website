"use client"
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

// 48px sub-navigation bar, directly beneath the top bar on every static page.
// It does not replace the left index or the right utility rail — it routes
// visitors to the five most pertinent surfaces on the site.
//
//   01 JURISDICTIONS | 02 INTERCEPTOR | 03 ROADMAP | 04 EVIDENCE DOCKET | 05 EXPRESS
//
// 05 EXPRESS is not a route: it toggles a hairline-bounded reveal panel that
// drops into the gap between the sub-bar and the page content, spanning the
// content zone between the left and right rails.

interface SubBarItem {
  index: string
  label: string
  href?: string
}

const SUB_NAV: SubBarItem[] = [
  { index: '01', label: 'Jurisdictions', href: '/jurisdictions' },
  { index: '02', label: 'Interceptor', href: '/product/interceptor' },
  { index: '03', label: 'Roadmap', href: '/roadmap' },
  { index: '04', label: 'Evidence Docket', href: '/evidence-docket' },
  { index: '05', label: 'Express' },
]

const EXPRESS_ACTIONS: { label: string; href: string; download?: boolean }[] = [
  { label: 'Download Proof Pack', href: '/evidence-docket' },
  { label: 'Pre-order Interceptor', href: '/plans' },
  { label: 'Verify Cryptographic Vault Specs', href: '/product/vlt' },
]

const isActive = (href: string, pathname: string) =>
  href === pathname || pathname.startsWith(`${href}/`)

export default function SubBar({ activePath }: { activePath: string }) {
  const [expressOpen, setExpressOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  // The panel collapses when the visitor clicks anywhere outside it, presses
  // Escape, or clicks 05 EXPRESS again.
  useEffect(() => {
    if (!expressOpen) return
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setExpressOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpressOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [expressOpen])

  // Collapse on navigation.
  useEffect(() => {
    setExpressOpen(false)
  }, [activePath])

  return (
    <div ref={wrapRef}>
      <nav className="rft-subbar" aria-label="Express navigation" style={{ background: '#050505' }}>
        {SUB_NAV.map((item) =>
          item.href ? (
            <Link
              key={item.index}
              href={item.href}
              className="rft-subbar-link"
              data-active={isActive(item.href, activePath) || undefined}
              aria-current={activePath === item.href ? 'page' : undefined}
            >
              <span className="rft-subbar-index">{item.index}</span> {item.label}
            </Link>
          ) : (
            <button
              key={item.index}
              type="button"
              className="rft-subbar-link"
              aria-expanded={expressOpen}
              data-active={expressOpen || undefined}
              onClick={() => setExpressOpen((v) => !v)}
            >
              <span className="rft-subbar-index">{item.index}</span> {item.label}
            </button>
          )
        )}
      </nav>

      {expressOpen && (
        <div className="rft-express" role="region" aria-label="Express actions">
          {EXPRESS_ACTIONS.map((a) => (
            <Link key={a.label} href={a.href} className="rft-express-action">
              [ {a.label} ]
            </Link>
          ))}
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  )
}

// The sub-bar and the EXPRESS panel both span the content zone between the
// rails on desktop and the full viewport below the desktop breakpoint. Every
// edge is a 1px white hairline at 15% opacity.
const SUBBAR_CSS = `
.rft-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;border-bottom:1px solid ${HAIRLINE};overflow-x:auto;}
.rft-subbar-link{display:flex;align-items:center;gap:8px;white-space:nowrap;background:transparent;border:0;border-right:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;text-decoration:none;padding:0 20px;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-subbar-link:hover,.rft-subbar-link:focus-visible{color:#CC5500;outline:none;}
.rft-subbar-link[data-active]{color:#C9A227;background:#0A0A1A;}
.rft-subbar-index{opacity:0.6;}
.rft-express{position:fixed;top:${FRAME.top + FRAME.subBar}px;left:0;right:0;height:56px;z-index:114;display:flex;align-items:stretch;background:#0A0A1A;border-bottom:1px solid ${HAIRLINE};}
.rft-express-action{flex:1 1 0;display:flex;align-items:center;justify-content:center;text-align:center;border-right:1px solid ${HAIRLINE};font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;text-decoration:none;padding:0 16px;transition:color 200ms ease-in-out;}
.rft-express-action:last-child{border-right:0;}
.rft-express-action:hover,.rft-express-action:focus-visible{color:#C9A227;outline:none;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-subbar,.rft-express{left:${FRAME.left}px;right:${FRAME.right}px;}
}
`
