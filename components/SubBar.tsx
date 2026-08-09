"use client"
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { useHomeView } from './HomeViewContext'

interface SubBarProps {
  onConsoleOpen: () => void
}

const N = 12

export default function SubBar({ onConsoleOpen }: SubBarProps) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const { view, setView, activeSlide, goToSlide } = useHomeView()
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // no-op: kept for future global sub-bar behaviour
  }, [pathname])

  return (
    <div ref={wrapRef} className="rft-subbar-wrap">
      <nav className="rft-subbar" aria-label="System control">
        {/* LEFT SIDE - System Console button */}
        <div className="rft-subbar-left">
          <button type="button" onClick={onConsoleOpen} className="rft-console-trigger" aria-label="Open system console">
            <span>SYSTEM CONSOLE</span>
          </button>
        </div>

        {/* CENTER - Slide navigation (home page only) */}
        {isHome && view === 'deck' && (
          <div className="rft-subbar-center" role="tablist" aria-label="Slide navigation">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => goToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              className="rft-subbar-arrow rft-subbar-arrow-prev"
            >
              &lt;
            </button>
            {/* SIMPLIFIED: Show current slide number instead of dots */}
            <div className="rft-subbar-counter">
              <span className="rft-subbar-counter-current">{activeSlide + 1}</span>
              <span className="rft-subbar-counter-divider">/</span>
              <span className="rft-subbar-counter-total">{N}</span>
            </div>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => goToSlide(activeSlide + 1)}
              disabled={activeSlide >= N - 2}
              className="rft-subbar-arrow rft-subbar-arrow-next"
            >
              &gt;
            </button>
          </div>
        )}

        {/* RIGHT SIDE - View toggle (HOME) or CTA buttons (STATIC PAGES) */}
        <div className="rft-subbar-right">
          {isHome ? (
            <div className="rft-view-toggle" role="group" aria-label="Home view mode">
              <button
                type="button"
                data-active={view === 'deck' || undefined}
                onClick={() => setView('deck')}
                className="rft-view-button"
              >
                DECK
              </button>
              <button
                type="button"
                data-active={view === 'executive' || undefined}
                onClick={() => setView('executive')}
                className="rft-view-button"
              >
                EXECUTIVE
              </button>
            </div>
          ) : (
            /* STATIC PAGES: Show EXPRESS and PLANS as CTAs */
            <div className="rft-cta-toggle" role="group" aria-label="Quick actions">
              <a href="/evidence-docket" className="rft-cta-button">
                EXPRESS
              </a>
              <a href="/plans" className="rft-cta-button">
                PLANS
              </a>
            </div>
          )}
        </div>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  )
}

const SUBBAR_CSS = `
.rft-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;border-bottom:1px solid ${HAIRLINE};background:#050505;}
.rft-subbar-left,.rft-subbar-right,.rft-subbar-center{display:flex;align-items:stretch;}
.rft-subbar-void{display:inline-block;width:1px;}
.rft-view-toggle{display:flex;align-items:stretch;}
/* WHITE BUTTONS WITH BLOOD ORANGE HOVER */
.rft-view-button{display:flex;align-items:center;background:transparent;border:1px solid rgba(255,255,255,0.3);cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;height:42px;transition:color 200ms ease-in-out,border-color 200ms ease-in-out;}
.rft-view-button:hover,.rft-view-button:focus-visible{color:#CC5500;border-color:#CC5500;outline:none;}
.rft-view-button[data-active]{color:#050505;background:#CC5500;}

/* SYSTEM CONSOLE ON LEFT */
.rft-console-trigger{display:flex;align-items:center;gap:10px;background:transparent;border:1px solid rgba(255,255,255,0.3);cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;height:42px;transition:color 200ms ease-in-out,border-color 200ms ease-in-out;}
.rft-console-trigger:hover,.rft-console-trigger:focus-visible{color:#CC5500;border-color:#CC5500;outline:none;}

/* SIMPLIFIED COUNTER */
.rft-subbar-center{position:absolute;left:50%;transform:translateX(-50%);height:100%;display:flex;align-items:center;gap:10px;}
.rft-subbar-counter{display:flex;align-items:baseline;gap:4px;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;letter-spacing:0.12em;color:rgba(255,255,255,0.45);user-select:none;}
.rft-subbar-counter-current{font-weight:400;color:#CC5500;}

.rft-subbar-arrow{width:18px;height:100%;background:transparent;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:12px;font-weight:400;color:rgba(255,255,255,0.5);transition:color 200ms ease-in-out;}
.rft-subbar-arrow:disabled{opacity:0.25;cursor:default;}
.rft-subbar-arrow:hover:not(:disabled),.rft-subbar-arrow:focus-visible:not(:disabled){color:#CC5500;outline:none;}

/* CTA BUTTONS FOR STATIC PAGES */
.rft-cta-toggle{display:flex;align-items:stretch;}
.rft-cta-button{display:flex;align-items:center;background:transparent;border:1px solid rgba(255,255,255,0.3);cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;height:42px;transition:color 200ms ease-in-out,border-color 200ms ease-in-out;text-decoration:none;}
.rft-cta-button:hover,.rft-cta-button:focus-visible{color:#CC5500;border-color:#CC5500;outline:none;}

@media (min-width:${FRAME.desktopMin}px){
  .rft-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-view-button{padding:0 10px;font-size:8px;}
  .rft-console-trigger span:first-child{display:none;}
  .rft-cta-button{padding:0 10px;font-size:8px;}
  .rft-subbar-counter{font-size:10px;}
}
`
