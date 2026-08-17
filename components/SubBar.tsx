"use client"
import { useRef } from 'react'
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

  return (
    <div ref={wrapRef} className="rft-subbar-wrap">
      <nav className="rft-subbar" aria-label="System control">
        {/* Left: RTFCT wordmark + MegaMenu, tied together. */}
        <div className="rft-subbar-left">
          <a href="/" className="rft-subbar-wordmark rtfct-brand" aria-label="RTFCT home">
            RTFCT
          </a>
          <button type="button" onClick={onConsoleOpen} className="rft-console-trigger" aria-label="Open menu">
            <span className="rft-console-hamburger" aria-hidden="true">☰</span>
            <span>MENU</span>
          </button>
        </div>

        {/* Center: ^ / v arrows with the 11-dot slide rail (12th dot opens the console). */}
        {isHome && view === 'deck' && (
          <div className="rft-subbar-dots" role="tablist" aria-label="Slide navigation">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => goToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              className="rft-subbar-arrow rft-subbar-arrow-prev"
            >
              ^
            </button>
            {Array.from({ length: N }).map((_, i) => {
              const isConsole = i === N - 1
              return (
                <button
                  key={i}
                  type="button"
                  role={isConsole ? undefined : 'tab'}
                  aria-label={isConsole ? 'Open system console' : `Go to slide ${i + 1}`}
                  aria-current={!isConsole && i === activeSlide ? 'true' : undefined}
                  data-active={!isConsole && i === activeSlide ? 'true' : undefined}
                  data-console={isConsole || undefined}
                  data-index={i}
                  onClick={() => (isConsole ? onConsoleOpen() : goToSlide(i))}
                  className="rft-subbar-dot"
                >
                  <span className="rft-subbar-dot-mark" aria-hidden="true" />
                </button>
              )
            })}
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => goToSlide(activeSlide + 1)}
              disabled={activeSlide >= N - 2}
              className="rft-subbar-arrow rft-subbar-arrow-next"
            >
              v
            </button>
          </div>
        )}

        {/* Right: DECK | EXECUTIVE | PLANS. */}
        <div className="rft-subbar-right" role="group" aria-label="Site views">
          {isHome ? (
            <>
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
            </>
          ) : (
            <>
              <a href="/" className="rft-view-button">DECK</a>
              <a href="/" className="rft-view-button">EXECUTIVE</a>
            </>
          )}
          <a
            href="/plans"
            data-active={pathname === '/plans' || undefined}
            className="rft-view-button"
          >
            PLANS
          </a>
        </div>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: SUBBAR_CSS }} />
    </div>
  )
}

const SUBBAR_CSS = `
.rft-subbar{position:fixed;top:${FRAME.top}px;left:0;right:0;height:${FRAME.subBar}px;z-index:115;display:flex;align-items:stretch;justify-content:space-between;border-bottom:1px solid ${HAIRLINE};background:#050505;}
.rft-subbar-left,.rft-subbar-right{display:flex;align-items:stretch;}
.rft-subbar-wordmark{display:flex;align-items:center;padding:0 16px;border-right:1px solid ${HAIRLINE};font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:300;letter-spacing:0.3em;color:#FFFFFF;text-decoration:none;transition:color 200ms ease-in-out;}
.rft-subbar-wordmark:hover,.rft-subbar-wordmark:focus-visible{color:#CC5500;outline:none;}
.rft-view-button{display:flex;align-items:center;background:transparent;border:0;border-left:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;text-decoration:none;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-view-button:hover,.rft-view-button:focus-visible{color:#CC5500;outline:none;}
.rft-view-button[data-active]{color:#050505;background:#C9A227;}
.rft-subbar-dots{position:absolute;left:50%;transform:translateX(-50%);height:100%;display:flex;align-items:center;gap:10px;}
.rft-subbar-arrow{width:20px;height:100%;background:transparent;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:16px;font-weight:300;line-height:1;color:rgba(255,255,255,0.5);transition:color 200ms ease-in-out;}
.rft-subbar-arrow-prev{padding-top:6px;}
.rft-subbar-arrow:disabled{opacity:0.25;cursor:default;}
.rft-subbar-arrow:hover:not(:disabled),.rft-subbar-arrow:focus-visible:not(:disabled){color:#C9A227;outline:none;}
.rft-subbar-dot{width:18px;height:100%;background:transparent;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;}
.rft-subbar-dot-mark{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,0.35);transition:background-color 200ms ease-in-out,transform 200ms ease-in-out;}
.rft-subbar-dot[data-active] .rft-subbar-dot-mark{background:#FFFFFF;transform:scale(1.35);}
.rft-subbar-dot[data-index="10"] .rft-subbar-dot-mark{background:#C9A227;}
.rft-subbar-dot[data-index="11"] .rft-subbar-dot-mark{background:#CC5500;}
.rft-subbar-dot:hover .rft-subbar-dot-mark,.rft-subbar-dot:focus-visible .rft-subbar-dot-mark{background:#CC5500;outline:none;}
.rft-subbar-dot[data-index="10"]:hover .rft-subbar-dot-mark,.rft-subbar-dot[data-index="10"]:focus-visible .rft-subbar-dot-mark{background:#C9A227;}
.rft-subbar-dot[data-index="11"]:hover .rft-subbar-dot-mark,.rft-subbar-dot[data-index="11"]:focus-visible .rft-subbar-dot-mark{background:#CC5500;}
.rft-console-trigger{display:flex;align-items:center;gap:10px;background:transparent;border:0;border-right:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:#FFFFFF;padding:0 16px;transition:color 200ms ease-in-out;}
.rft-console-trigger:hover,.rft-console-trigger:focus-visible{color:#C9A227;outline:none;}
.rft-console-hamburger{font-size:13px;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-subbar{left:${FRAME.left}px;right:${FRAME.right}px;}
}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-view-button{padding:0 10px;font-size:8px;}
  .rft-subbar-wordmark{padding:0 10px;}
  .rft-console-trigger span:last-child{display:none;}
  .rft-console-hamburger{font-size:15px;}
  .rft-subbar-dot-mark{width:5px;height:5px;}
  .rft-subbar-dots{gap:6px;}
}
`
