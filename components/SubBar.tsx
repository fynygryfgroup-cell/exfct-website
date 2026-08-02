"use client"
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

// 48px sub-navigation bar, directly beneath the top bar on every static page.
// It does not replace the left index or the right utility rail — it routes
// visitors to the five most pertinent surfaces on the site.
//
//   JURISDICTIONS | INTERCEPTOR | ROADMAP | EVIDENCE DOCKET | EXPRESS
//
// The entries are flushed to the right edge of the content zone. EXPRESS is
// not a route: it toggles a hairline-bounded dropdown that hangs from its own
// button, styled like the left-rail flyouts — gold header, white actions,
// 0.5px hairline dividers.

interface SubBarItem {
  label: string
  href?: string
}

const SUB_NAV: SubBarItem[] = [
  { label: 'Jurisdictions', href: '/jurisdictions' },
  { label: 'Interceptor', href: '/product/interceptor' },
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'Evidence Docket', href: '/evidence-docket' },
  { label: 'Express' },
]

const EXPRESS_ACTIONS: { label: string; href: string; download?: boolean }[] = [
  { label: 'Download Proof Pack', href: '/evidence-docket' },
  { label: 'Pre-order Interceptor', href: '/plans' },
  { label: 'Verify Cryptographic Vault Specs', href: '/product/vlt' },
  { label: 'Intelligence Archive', href: '/resources' },
]

const isActive = (href: string, pathname: string) =>
  href === pathname || pathname.startsWith(`${href}/`)

export default function SubBar({ activePath }: { activePath: string }) {
  const [expressOpen, setExpressOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  // The dropdown collapses when the visitor clicks anywhere outside it,
  // presses Escape, or clicks EXPRESS again.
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
    <div ref={wrapRef} className="rft-subbar-wrap">
      <nav className="rft-subbar" aria-label="Express navigation" style={{ background: '#050505' }}>
        {SUB_NAV.map((item) =>
          item.href ? (
            <Link
              key={item.label}
              href={item.href}
              className="rft-subbar-link"
              data-active={isActive(item.href, activePath) || undefined}
              aria-current={activePath === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ) : (
            <span key={item.label} className="rft-subbar-slot">
              <button
                type="button"
                className="rft-subbar-link"
                aria-expanded={expressOpen}
                data-dulled={expressOpen || undefined}
                onClick={() => setExpressOpen((v) => !v)}
              >
                {item.label}
              </button>

              {expressOpen && (
                <div className="rft-express" role="menu" aria-label="Express actions" style={{ background: '#050505' }}>
                  <span className="rft-express-head">{item.label}</span>
                  {EXPRESS_ACTIONS.map((a) => (
                    <Link key={a.label} href={a.href} className="rft-express-action">
                      {a.label}
                    </Link>
                  ))}
                </div>
              )}
            </span>
          )
        )}
      </nav>

      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  )
}

// The sub-bar spans the content zone between the rails on desktop and the
// full viewport below the desktop breakpoint; the EXPRESS dropdown hangs from
// its button. Every edge is a 1px white hairline at 15% opacity.
const SUBBAR_CSS = `
.rft-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:flex-end;border-bottom:1px solid ${HAIRLINE};}
.rft-subbar-link{display:flex;align-items:center;white-space:nowrap;background:transparent;border:0;border-left:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;text-decoration:none;padding:0 20px;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-subbar-link:hover,.rft-subbar-link:focus-visible{color:#CC5500;outline:none;}
.rft-subbar-link[data-active]{color:#C9A227;background:#0A0A1A;}
.rft-subbar-link[data-dulled]{color:rgba(255,255,255,0.15);}
.rft-subbar-slot{position:relative;display:flex;align-items:stretch;}
.rft-express{position:absolute;top:100%;right:0;min-width:260px;z-index:120;display:flex;flex-direction:column;border:1px solid ${HAIRLINE};}
.rft-express-head{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#C9A227;padding:12px 18px;border-bottom:1px solid ${HAIRLINE};}
.rft-express-action{display:block;border-bottom:0.5px solid ${HAIRLINE};font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;text-decoration:none;padding:10px 18px;transition:color 200ms ease-in-out;}
.rft-express-action:last-child{border-bottom:0;}
.rft-express-action:hover,.rft-express-action:focus-visible{color:#CC5500;outline:none;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
}
`
