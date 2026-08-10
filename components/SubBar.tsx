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
        {/* LEFT SIDE - System Console button with ORANGE background */}
        <div className="rft-subbar-left">
          <button type="button" onClick={onConsoleOpen} className="rft-console-trigger" aria-label="Open system console">
            <span>SYSTEM CONSOLE</span>
          </button>
        </div>

        {/* CENTER - Slide navigation (home page only) */}
        {isHome && view === 'deck' && (
          <div className="rft-subbar-center" role="tablist" aria-label="Slide navigation">
            {/* PREVIOUS - Bigger arrow button */}
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => goToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              className="rft-subbar-arrow rft-subbar-arrow-prev"
            >
              <span className="arrow-icon">^</span>
            </button>
            
            {/* SIMPLIFIED COUNTER in framed container */}
            <div className="rft-subbar-counter-frame">
              <span className="rft-subbar-counter-current">{activeSlide + 1}</span>
              <span className="rft-subbar-counter-divider">/</span>
              <span className="rft-subbar-counter-total">{N}</span>
            </div>
            
            {/* NEXT - Bigger arrow button */}
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => goToSlide(activeSlide + 1)}
              disabled={activeSlide >= N - 2}
              className="rft-subbar-arrow rft-subbar-arrow-next"
            >
              <span className="arrow-icon">v</span>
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
                className="rft-view-button rft-deck-button"
              >
                <span className="btn-line" />
                DECK
                <span className="btn-line" />
              </button>
              <button
                type="button"
                data-active={view === 'executive' || undefined}
                onClick={() => setView('executive')}
                className="rft-view-button"
              >
                <span className="btn-line" />
                EXECUTIVE
                <span className="btn-line" />
              </button>
            </div>
          ) : (
            /* STATIC PAGES: Show EXPRESS and PLANS as CTAs */
            <div className="rft-cta-toggle" role="group" aria-label="Quick actions">
              <a href="/evidence-docket" className="rft-cta-button">
                <span className="btn-line" />
                EXPRESS
                <span className="btn-line" />
              </a>
              <a href="/plans" className="rft-cta-button">
                <span className="btn-line" />
                PLANS
                <span className="btn-line" />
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

/* SYSTEM CONSOLE BUTTON - ORANGE background with white text */
.rft-console-trigger{display:flex;align-items:center;gap:10px;background:#CC5500;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;height:100%;transition:background-color 200ms ease-in-out;}
.rft-console-trigger:hover,.rft-console-trigger:focus-visible{background:#C9A227;outline:none;}

/* DECK/EXEC BUTTONS - DECK always yellow, EXECUTIVE yellow when active, both white text */
.rft-view-button{display:flex;align-items:center;gap:8px;background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;height:100%;position:relative;transition:background-color 200ms ease-in-out,color 200ms ease-in-out;}
.rft-view-button:hover,.rft-view-button:focus-visible{color:#CC5500;outline:none;}
.rft-view-button[data-active]{background:#C9A227;color:#FFFFFF;}

/* DECK button always yellow */
.rft-deck-button{background:#C9A227;}
.rft-deck-button:hover,.rft-deck-button:focus-visible{color:#FFFFFF;}
.rft-deck-button .btn-line{background:rgba(255,255,255,0.3);}
.rft-deck-button:hover .btn-line{background:#FFFFFF;}

/* Cross-bar animation */
.rft-view-button .btn-line{position:absolute;top:0;bottom:0;width:1px;background:rgba(255,255,255,0.3);transition:background-color 200ms ease-in-out;}
.rft-view-button .btn-line:first-child{left:0;}
.rft-view-button .btn-line:last-child{right:0;}
.rft-view-button:hover .btn-line{background:#CC5500;}
.rft-view-button[data-active] .btn-line{background:#050505;}

/* CTA BUTTONS FOR STATIC PAGES */
.rft-cta-toggle{display:flex;align-items:stretch;}
.rft-cta-button{display:flex;align-items:center;gap:8px;background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;height:100%;position:relative;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;text-decoration:none;}
.rft-cta-button:hover,.rft-cta-button:focus-visible{color:#CC5500;outline:none;}
.rft-cta-button .btn-line{position:absolute;top:0;bottom:0;width:1px;background:rgba(255,255,255,0.3);transition:background-color 200ms ease-in-out;}
.rft-cta-button .btn-line:first-child{left:0;}
.rft-cta-button .btn-line:last-child{right:0;}
.rft-cta-button:hover .btn-line{background:#CC5500;}

/* CENTER COUNTER - Framed similar to System Console */
.rft-subbar-center{position:absolute;left:50%;transform:translateX(-50%);height:100%;display:flex;align-items:center;gap:10px;}
.rft-subbar-counter-frame{display:flex;align-items:center;gap:8px;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:14px;letter-spacing:0.12em;color:rgba(255,255,255,0.45);padding:0 16px;height:100%;border-left:1px solid ${HAIRLINE};border-right:1px solid ${HAIRLINE};}
.rft-subbar-counter-current{font-weight:400;color:#CC5500;}

/* ARROW BUTTONS - Bigger and bolder */
.rft-subbar-arrow{width:24px;height:100%;background:transparent;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:16px;font-weight:700;color:rgba(255,255,255,0.7);transition:color 200ms ease-in-out;}
.rft-subbar-arrow:disabled{opacity:0.25;cursor:default;}
.rft-subbar-arrow:hover:not(:disabled),.rft-subbar-arrow:focus-visible:not(:disabled){color:#CC5500;outline:none;}
./* Arrow icons - bigger */
.rft-subbar-arrow .arrow-icon{display:block;}

@media (min-width:${FRAME.desktopMin}px){
  .rft-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-view-button{padding:0 10px;font-size:10px;}
  .rft-console-trigger span:first-child{display:none;}
  .rft-cta-button{padding:0 10px;font-size:10px;}
  .rft-subbar-counter-frame{padding:0 10px;font-size:12px;}
  .rft-subbar-arrow{width:20px;font-size:14px;}
}
`
