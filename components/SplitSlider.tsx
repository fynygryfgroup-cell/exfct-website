"use client"
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import JurisdictionsHandoff from './JurisdictionsHandoff'
import JurisdictionsHero from './JurisdictionsHero'

// RFT — Global Patchwork split-slider.
//
// A full-width 50/50 split hero. Ten narrative slides plus a final transition
// slide that hands off to the Jurisdictions section. Each transition flips the
// sides: the copy alternates left <-> right and the imagery alternates the
// opposite way. On every activation the physically-left half slides UP into
// place and the physically-right half slides DOWN, both cross-fading over
// 0.5s ease-in-out.
//
// Locked palette for this hero (Visual Physics Canon + burnt-orange accent):
//   Void   #050505  · field / background
//   Blue   #1A1A1A  · Institutional Blue (primary structure)
//   Gold   #C9A227  · Premium Gold (wordmarks, arrows, CTAs, active state)
//   Orange #cc5500  · Burnt Orange (sparingly — 10-15% accent)
//   White  #FFFFFF  · text / readability
//
// Imagery is AI-generated raster served from /assets/slides/slide-NN.webp. Each
// slot has a palette-only gradient fallback so the hero renders on-brand even
// before an image is dropped in (or if one fails to load).

interface Slide {
  id: number
  headline: string
  subhead: string
  image: string
  imageAlt: string
  cta: { label: string; href: string }
}

const SLIDES: Slide[] = [
  {
    id: 1,
    headline: 'THE FALSE SUMMER',
    subhead: 'Organizations think they have time. Regulators are not waiting.',
    image: '/assets/slides/slide-01.webp',
    imageAlt: 'A calm ocean at sunset with a distant storm gathering on the horizon.',
    cta: { label: 'REVIEW THE PENALTY MATRIX', href: '/exposure' },
  },
  {
    id: 2,
    headline: 'THE COMPLIANCE STORM',
    subhead: '2027 will bring federal AI laws, EU AI Act fines, and state-level crackdowns.',
    image: '/assets/slides/slide-02.webp',
    imageAlt: 'A storm breaking over a city skyline lit by lightning.',
    cta: { label: 'CALCULATE YOUR RISK', href: '/exposure' },
  },
  {
    id: 3,
    headline: '1,095 DAYS',
    subhead: 'The retention anchor. In court, history is evidence. Its absence is liability.',
    image: '/assets/slides/slide-03.webp',
    imageAlt: 'A minimalist clock face reading 1,095 against a radial glow.',
    cta: { label: 'REVIEW THE INTERCEPTOR ARCHITECTURE', href: '/interceptor' },
  },
  {
    id: 4,
    headline: '$20,000 PER VIOLATION',
    subhead: 'Colorado SB 24-205. Uncapped. One violation costs nearly as much as one year of RTFCT.',
    image: '/assets/slides/slide-04.webp',
    imageAlt: 'A bar chart contrasting the annual RTFCT cost against uncapped violation fines.',
    cta: { label: 'DOWNLOAD THE FRAMEWORK', href: '/resources' },
  },
  {
    id: 5,
    headline: 'A POLICY IS NOT A CONTROL',
    subhead: 'Courts have already ruled. Adobe. SolarWinds. Capital One.',
    image: '/assets/slides/slide-05.webp',
    imageAlt: 'A gavel coming down on a stack of papers labelled Policy.',
    cta: { label: 'ACCESS THE REGULATORY FEED', href: '/coverage' },
  },
  {
    id: 6,
    headline: 'THE STATE PATCHWORK',
    subhead: '50 jurisdictions. Incompatible definitions. No preemption.',
    image: '/assets/slides/slide-06.webp',
    imageAlt: 'A fractured map of the United States, each state a different shade, cracks running between them.',
    cta: { label: 'REVIEW THE PENALTY MATRIX', href: '/exposure' },
  },
  {
    id: 7,
    headline: 'THE GLOBAL PATCHWORK',
    subhead: 'EU AI Act. US Federal Rules. 50 State Laws. No two are the same.',
    image: '/assets/slides/slide-07.webp',
    imageAlt: 'A world map overlaid with intersecting jurisdiction circles.',
    cta: { label: 'DOWNLOAD THE FRAMEWORK', href: '/resources' },
  },
  {
    id: 8,
    headline: 'TRUMP EO 14409: JUNE 2, 2026',
    subhead: '"Voluntary" 30-day federal review. Your models are now in the permanent record.',
    image: '/assets/slides/slide-08.webp',
    imageAlt: 'The US Capitol building with a clock overlay marking a countdown.',
    cta: { label: 'CALCULATE YOUR RISK', href: '/exposure' },
  },
  {
    id: 9,
    headline: 'EU VOTE: JUNE 16, 2026',
    subhead: 'Parliament delays high-risk enforcement to December 2027. Not a reprieve. A trap.',
    image: '/assets/slides/slide-09.webp',
    imageAlt: 'The EU flag with a countdown timer over its ring of stars.',
    cta: { label: 'DOWNLOAD THE EVIDENCE DOCKET', href: '/resources' },
  },
  {
    id: 10,
    headline: 'THE RTFCT DIFFERENCE',
    subhead: 'Structural compliance as infrastructure. No more "reasonable effort."',
    image: '/assets/slides/slide-10.webp',
    imageAlt: 'A 3D render of the RTFCT architecture: Sovereign Vault, Interceptor, Forge, Gateway.',
    cta: { label: 'REVIEW THE INTERCEPTOR ARCHITECTURE', href: '/interceptor' },
  },
  {
    id: 11,
    headline: 'EXPLORE THE JURISDICTIONS',
    subhead: 'Dive into the global regulatory landscape and how RTFCT unifies compliance.',
    image: '/assets/slides/slide-11.webp',
    imageAlt: 'A globe with glowing latitude and longitude lines and hotspots over key jurisdictions.',
    cta: { label: 'EXPLORE JURISDICTIONS', href: '/jurisdictions' },
  },
]

const SLIDER_CSS = `
.rfth{position:relative;width:100%;height:100%;overflow:hidden;background:#050505;}
.rfth-slides{position:absolute;inset:0;}
.rfth-slide{position:absolute;inset:0;opacity:0;visibility:hidden;z-index:0;transition:opacity 500ms ease-in-out,visibility 500ms ease-in-out;}
.rfth-slide.is-active{opacity:1;visibility:visible;z-index:1;}
.rfth-grid{display:flex;flex-direction:column;width:100%;height:100%;}
.rfth-half{position:relative;height:50%;overflow:hidden;}
.rfth-slide.is-active .rfth-half-left{animation:rfthEnterUp 500ms ease-in-out both;}
.rfth-slide.is-active .rfth-half-right{animation:rfthEnterDown 500ms ease-in-out both;}
@media (min-width:768px){
  .rfth-grid{flex-direction:row;}
  .rfth-half{height:100%;width:50%;}
}
@keyframes rfthEnterUp{from{opacity:0;transform:translateY(44px);}to{opacity:1;transform:translateY(0);}}
@keyframes rfthEnterDown{from{opacity:0;transform:translateY(-44px);}to{opacity:1;transform:translateY(0);}}
@media (prefers-reduced-motion:reduce){
  .rfth-slide.is-active .rfth-half-left,.rfth-slide.is-active .rfth-half-right{animation:none;}
}
.rfth-copy{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:96px 32px 120px;}
.rfth-copy-inner{width:100%;max-width:34rem;}
.rfth-headline{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.08;letter-spacing:0.01em;font-size:clamp(2rem,4.6vw,4rem);margin-bottom:1.5rem;}
.rfth-subhead{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:#FFFFFF;opacity:0.72;line-height:1.6;font-size:clamp(1rem,1.35vw,1.125rem);margin-bottom:2rem;}
.rfth-cta{display:inline-block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;text-decoration:none;color:#C9A227;border:1px solid #C9A227;padding:14px 22px;transition:background-color 300ms ease-in-out,color 300ms ease-in-out,border-color 300ms ease-in-out;}
.rfth-cta:hover,.rfth-cta:focus-visible{background-color:#cc5500;border-color:#cc5500;color:#FFFFFF;outline:none;}
.rfth-visual{position:relative;width:100%;height:100%;}
.rfth-visual-fallback{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 25%,rgba(26,26,26,0.85) 0%,rgba(9,9,9,1) 62%),radial-gradient(80% 70% at 82% 88%,rgba(204,85,0,0.35) 0%,rgba(9,9,9,0) 55%);}
.rfth-visual-fallback::after{content:"";position:absolute;inset:0;background:radial-gradient(40% 40% at 68% 30%,rgba(201,162,39,0.28) 0%,rgba(9,9,9,0) 70%);}
.rfth-visual-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.rfth-divider{position:absolute;inset-block:0;left:50%;width:1px;background:rgba(201,162,39,0.18);z-index:10;pointer-events:none;}
.rfth-rail{position:absolute;right:22px;top:50%;transform:translateY(-50%);z-index:40;display:flex;flex-direction:column;align-items:center;gap:16px;}
.rfth-arrow{display:flex;align-items:center;justify-content:center;width:48px;height:48px;background:transparent;border:1px solid rgba(201,162,39,0.4);color:#C9A227;cursor:pointer;transition:background-color 300ms ease-in-out,border-color 300ms ease-in-out,color 300ms ease-in-out;padding:0;}
.rfth-arrow:hover:not(:disabled),.rfth-arrow:focus-visible:not(:disabled){background-color:#cc5500;border-color:#cc5500;color:#FFFFFF;outline:none;}
.rfth-arrow:disabled{opacity:0.3;cursor:default;}
.rfth-arrow svg{width:22px;height:22px;}
.rfth-counter{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;letter-spacing:0.12em;color:rgba(255,255,255,0.45);user-select:none;}
.rfth-counter b{font-weight:400;color:#C9A227;}
.rfth-dots{display:flex;flex-direction:column;align-items:center;gap:2px;}
.rfth-dot{display:flex;align-items:center;justify-content:center;cursor:pointer;padding:7px;margin:-2px 0;background:transparent;border:0;}
.rfth-dot-mark{display:block;width:5px;height:5px;border-radius:9999px;background-color:rgba(255,255,255,0.3);transition:all 400ms ease-in-out;}
.rfth-dot:hover .rfth-dot-mark{background-color:#8AFF00;}
.rfth-dot[aria-current="true"] .rfth-dot-mark{width:8px;height:8px;background-color:#8AFF00;box-shadow:0 0 10px rgba(138,255,0,0.6);}
@media (max-width:767px){
  .rfth-divider{display:none;}
  .rfth-rail{right:14px;gap:12px;}
}
`

function Copy({ s, onCtaClick }: { s: Slide; onCtaClick?: (e: React.MouseEvent) => void }) {
  return (
    <div className="rfth-copy">
      <div className="rfth-copy-inner">
        <h2 className="rfth-headline">{s.headline}</h2>
        <p className="rfth-subhead">{s.subhead}</p>
        <a className="prague-btn" href={s.cta.href} onClick={onCtaClick}>
          <span className="a-btn-line" />
          {s.cta.label} &rarr;
        </a>
      </div>
    </div>
  )
}

function Visual({ s }: { s: Slide }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="rfth-visual" role="img" aria-label={s.imageAlt}>
      <div className="rfth-visual-fallback" aria-hidden="true" />
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="rfth-visual-img"
          src={s.image}
          alt=""
          aria-hidden="true"
          loading={s.id === 1 ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

export default function SplitSlider() {
  const N = SLIDES.length
  const router = useRouter()
  const rootRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const activeRef = useRef(0)
  const lockedRef = useRef(false)

  // §3 — the jurisdictions torn-photograph split IS the final slide. Reaching
  // it (by scroll, arrow, or dot) plays the split entrance and then silently
  // navigates to the full static /jurisdictions page — where the same hero sits
  // above the jurisdiction grid, so the handoff is seamless.
  useEffect(() => {
    if (active === N - 1) setTransitioning(true)
  }, [active, N])

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(N - 1, index))
      activeRef.current = clamped
      setActive(clamped)
    },
    [N]
  )

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    // Discrete cooldown for keyboard/touch (each gesture is one event).
    const COOLDOWN = 500
    // Trackpad/mouse momentum fires a stream of wheel events for one flick;
    // keep the slider locked until the stream goes idle for this long, so a
    // single gesture only advances one slide.
    const WHEEL_IDLE = 260

    let unlockTimer: number | undefined
    const scheduleUnlock = (ms: number) => {
      if (unlockTimer) window.clearTimeout(unlockTimer)
      unlockTimer = window.setTimeout(() => {
        lockedRef.current = false
      }, ms)
    }

    const advance = (dir: 1 | -1) => {
      const next = activeRef.current + dir
      if (next < 0 || next >= N) return
      activeRef.current = next
      setActive(next)
    }

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return
      e.preventDefault()
      if (lockedRef.current) {
        // Still coasting on inertia — extend the lock so momentum can't advance again.
        scheduleUnlock(WHEEL_IDLE)
        return
      }
      lockedRef.current = true
      advance(e.deltaY > 0 ? 1 : -1)
      scheduleUnlock(WHEEL_IDLE)
    }
    const onKey = (e: KeyboardEvent) => {
      const forward = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight'
      const back = e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft'
      if (!forward && !back) return
      e.preventDefault()
      if (lockedRef.current) return
      lockedRef.current = true
      advance(forward ? 1 : -1)
      scheduleUnlock(COOLDOWN)
    }
    let touchStartY = 0
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0
    }
    const onTouchEnd = (e: TouchEvent) => {
      const endY = e.changedTouches[0]?.clientY ?? touchStartY
      const dy = touchStartY - endY
      if (Math.abs(dy) <= 40 || lockedRef.current) return
      lockedRef.current = true
      advance(dy > 0 ? 1 : -1)
      scheduleUnlock(COOLDOWN)
    }

    root.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    root.addEventListener('touchstart', onTouchStart, { passive: true })
    root.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      if (unlockTimer) window.clearTimeout(unlockTimer)
      root.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      root.removeEventListener('touchstart', onTouchStart)
      root.removeEventListener('touchend', onTouchEnd)
    }
  }, [N])

  return (
    <section
      ref={rootRef}
      className="rfth"
      aria-label="RTFCT global patchwork prologue"
      aria-roledescription="carousel"
    >
      <style dangerouslySetInnerHTML={{ __html: SLIDER_CSS }} />

      {/* Slides — exactly one is active at a time. Copy and imagery alternate
          sides each transition; the physical left half slides up, the right
          half slides down. */}
      <div className="rfth-slides">
        {SLIDES.map((s, i) => {
          const copyLeft = i % 2 === 0
          const isFinal = i === N - 1
          const copy = <Copy s={s} />
          const left = copyLeft ? copy : <Visual s={s} />
          const right = copyLeft ? <Visual s={s} /> : copy
          return (
            <article
              key={s.id}
              className={`rfth-slide${i === active ? ' is-active' : ''}`}
              aria-hidden={i === active ? undefined : true}
              aria-label={`${s.id} of ${N}: ${s.headline}`}
            >
              {isFinal ? (
                // The jurisdictions hero, full-bleed — the base the torn-photo
                // overlay forms into before the silent handoff.
                <JurisdictionsHero />
              ) : (
                <div className="rfth-grid">
                  <div className="rfth-half rfth-half-left">{left}</div>
                  <div className="rfth-half rfth-half-right">{right}</div>
                </div>
              )}
            </article>
          )
        })}
      </div>

      {/* Center divider (desktop) */}
      <div className="rfth-divider" />

      {/* Right rail: prev arrow, counter, dots, next arrow — vertically centered. */}
      <div className="rfth-rail">
        <button
          type="button"
          className="rfth-arrow"
          aria-label="Previous slide"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 15l6-6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="rfth-counter" aria-hidden="true">
          <b>{String(active + 1).padStart(2, '0')}</b> / {String(N).padStart(2, '0')}
        </div>

        <div className="rfth-dots" role="tablist" aria-label="Slide navigation">
          {SLIDES.map((s, i) => (
            <button
              type="button"
              key={s.id}
              className="rfth-dot"
              role="tab"
              aria-current={i === active ? 'true' : undefined}
              aria-label={`Go to slide ${s.id}: ${s.headline}`}
              onClick={() => goTo(i)}
            >
              <span className="rfth-dot-mark" aria-hidden="true" />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="rfth-arrow"
          aria-label="Next slide"
          onClick={() => goTo(active + 1)}
          disabled={active === N - 1}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* §3 — torn-photograph hand-off to /jurisdictions. The universal top/
          bottom bars (GlobalFrame) stay fixed above this overlay throughout. */}
      {transitioning && (
        <JurisdictionsHandoff onComplete={() => router.push('/jurisdictions')} />
      )}
    </section>
  )
}
