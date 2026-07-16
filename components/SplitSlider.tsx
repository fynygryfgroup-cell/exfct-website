"use client"
import { useEffect, useRef } from 'react'
import { HeroKeyframes, HeroVisual, type HeroVisualKey } from './hero/HeroVisuals'

// RFT-156 / RFT-157 hero fix — The 9-Sovereign narrative prologue.
//
// Single-slide containment is PURE CSS and does NOT depend on JavaScript: nine
// hidden radio inputs drive which slide is opacity:1 via the CSS :checked sibling
// selector, so exactly one slide is ever visible — even before hydration or with
// JS disabled. Progressive enhancement then layers navigation on top: the mouse
// wheel, Up/Down (and PageUp/PageDown) keys, and a trackpad/touch swipe all
// advance the slider by flipping the checked radio. The right-rail dots and
// PRODUCT / BYPASS links keep working with no JS. Advancing past the final slide
// hard-cuts to the static /product sub-homepage.
//
// Locked palette (this hero owns its own system, distinct from the site-wide
// Prague tokens — see scripts/style-audit.mjs hero allowlist):
//   Black #000000 · Gold #D4AF37 · Neon Green #39FF14 · White #FFFFFF

interface Slide {
  id: number
  headline: string
  subhead: string
  visual: HeroVisualKey
}

const SLIDES: Slide[] = [
  {
    id: 1,
    headline: 'THE REGULATORY THEATRE',
    subhead: 'Ambiguity is not a bug. It is a feature of the political process.',
    visual: 'hollow-stage',
  },
  {
    id: 2,
    headline: 'EU VOTE: JUNE 16, 2026',
    subhead: 'Parliament delays high-risk enforcement to December 2027. Not a reprieve. A trap.',
    visual: 'temporal-fold',
  },
  {
    id: 3,
    headline: 'TRUMP EO 14409: JUNE 2, 2026',
    subhead: '"Voluntary" 30-day federal review. Your models are now in the permanent record.',
    visual: 'indelible-ripple',
  },
  {
    id: 4,
    headline: 'THE STATE PATCHWORK',
    subhead: '50 jurisdictions. Incompatible definitions. No preemption.',
    visual: 'moire-field',
  },
  {
    id: 5,
    headline: '€35 MILLION OR 7%',
    subhead: 'EU AI Act Tier 1. Revenue-based penalties are not theoretical.',
    visual: 'event-horizon',
  },
  {
    id: 6,
    headline: '$20,000 PER VIOLATION',
    subhead: 'Colorado SB 24-205. Uncapped. One violation costs nearly as much as one year of RTFCT.',
    visual: 'quantum-cascade',
  },
  {
    id: 7,
    headline: '1,095 DAYS',
    subhead: 'The retention anchor. In court, history is evidence. Its absence is liability.',
    visual: 'phosphorescent-trail',
  },
  {
    id: 8,
    headline: 'A POLICY IS NOT A CONTROL',
    subhead: 'Courts have already ruled. Adobe. SolarWinds. Capital One.',
    visual: 'mirage-monolith',
  },
  {
    id: 9,
    headline: 'RTFCT',
    subhead: 'Sidecar Capture is the lead. VLT is the protection layer. Structural compliance as infrastructure.',
    visual: 'convergence-singularity',
  },
]

// CSS-only slide switching. For each slide k, when its radio is :checked, that
// slide becomes visible, its counter shows, and its dot marks active. Built as a
// plain string injected once, so containment is fully server-rendered.
function buildSliderCss(n: number): string {
  const rules: string[] = []
  for (let k = 1; k <= n; k++) {
    const checked = `.rfth-input:nth-of-type(${k}):checked`
    rules.push(`${checked} ~ .rfth-slides .rfth-slide:nth-child(${k}){opacity:1;visibility:visible;z-index:1;}`)
    rules.push(`${checked} ~ .rfth-controls .rfth-count:nth-child(${k}){display:inline;}`)
    rules.push(`${checked} ~ .rfth-controls .rfth-dot:nth-child(${k}) .rfth-dot-mark{width:8px;height:8px;background-color:#39FF14;box-shadow:0 0 10px rgba(57,255,20,0.6);}`)
    rules.push(`.rfth-input:nth-of-type(${k}):focus-visible ~ .rfth-controls .rfth-dot:nth-child(${k}) .rfth-dot-mark{outline:2px solid #D4AF37;outline-offset:3px;}`)
  }
  return rules.join('\n')
}

const SLIDER_CSS = `
.rfth{position:relative;width:100%;height:100vh;height:100svh;overflow:hidden;background:#000000;}
.rfth-input{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}
.rfth-slides{position:absolute;inset:0;}
.rfth-slide{position:absolute;inset:0;opacity:0;visibility:hidden;z-index:0;transition:opacity 700ms cubic-bezier(0.65,0,0.35,1),visibility 700ms;}
.rfth-controls{position:absolute;right:22px;top:50%;transform:translateY(-50%);z-index:40;display:flex;flex-direction:column;align-items:center;gap:18px;}
.rfth-counter{font-size:10px;letter-spacing:0.1em;color:rgba(255,255,255,0.35);user-select:none;}
.rfth-count{display:none;color:#39FF14;}
.rfth-count-total{margin-left:6px;color:rgba(255,255,255,0.35);}
.rfth-count-sep{margin:0 4px;opacity:0.5;}
.rfth-dots{display:flex;flex-direction:column;align-items:center;gap:2px;}
.rfth-dot{display:flex;align-items:center;justify-content:center;cursor:pointer;padding:8px;margin:-2px 0;}
.rfth-dot-mark{display:block;width:5px;height:5px;border-radius:9999px;background-color:rgba(255,255,255,0.3);transition:all 500ms;}
.rfth-dot:hover .rfth-dot-mark{background-color:#D4AF37;}
.rfth-actions{display:flex;flex-direction:column;align-items:stretch;gap:10px;margin-top:6px;}
.rfth-action{font-size:10px;letter-spacing:0.2em;text-transform:uppercase;text-align:center;color:#D4AF37;border:1px solid rgba(212,175,55,0.4);padding:10px 16px;transition:background-color 400ms,border-color 400ms,color 400ms;text-decoration:none;}
.rfth-action:hover{background-color:rgba(212,175,55,0.1);border-color:#D4AF37;}
.rfth-action-bypass{color:rgba(255,255,255,0.65);border-color:rgba(255,255,255,0.25);}
.rfth-action-bypass:hover{color:#D4AF37;border-color:#D4AF37;background-color:rgba(212,175,55,0.06);}
.rfth-divider{position:absolute;inset-block:0;left:50%;width:1px;background:rgba(212,175,55,0.15);z-index:10;pointer-events:none;}
.rfth-chrome{position:absolute;left:0;right:0;z-index:30;display:flex;pointer-events:none;}
.rfth-chrome-top{top:0;height:96px;align-items:center;background:rgba(0,0,0,0.4);border-bottom:1px solid rgba(255,255,255,0.2);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);}
.rfth-chrome-bottom{bottom:0;height:120px;align-items:flex-end;background:rgba(0,0,0,0.4);border-top:1px solid rgba(255,255,255,0.2);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);}
${buildSliderCss(SLIDES.length)}
@media (max-width:1023px){
  .rfth-divider{display:none;}
  .rfth-controls{right:14px;gap:14px;}
}
`

function Copy({ s }: { s: Slide }) {
  return (
    <div className="w-full h-full flex items-center justify-center px-8 lg:px-16 pt-24 pb-28">
      <div className="w-full max-w-md">
        <h2 className="font-montserrat uppercase text-[clamp(1.8rem,3.2vw,3rem)] font-light text-[#FFFFFF] leading-[1.1] mb-6">
          {s.headline}
        </h2>
        <p className="font-montserrat text-[clamp(1rem,1.6vw,1.3rem)] font-light text-[#FFFFFF]/70 leading-relaxed">
          {s.subhead}
        </p>
      </div>
    </div>
  )
}

export default function SplitSlider() {
  const N = SLIDES.length
  const rootRef = useRef<HTMLElement>(null)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    // ~matches the 700ms slide transition so one gesture = one slide.
    const COOLDOWN = 720
    let locked = false

    const currentIndex = () => {
      const i = inputRefs.current.findIndex((r) => r?.checked)
      return i < 0 ? 0 : i
    }

    const advance = (dir: 1 | -1) => {
      if (locked) return
      const next = currentIndex() + dir
      if (next < 0) return
      if (next >= N) {
        // Come off the slider onto the static product sub-homepage.
        window.location.assign('/product')
        return
      }
      const target = inputRefs.current[next]
      if (!target) return
      locked = true
      target.checked = true
      window.setTimeout(() => {
        locked = false
      }, COOLDOWN)
    }

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return
      e.preventDefault()
      advance(e.deltaY > 0 ? 1 : -1)
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        advance(1)
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        advance(-1)
      }
    }

    let touchStartY = 0
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0
    }
    const onTouchEnd = (e: TouchEvent) => {
      const endY = e.changedTouches[0]?.clientY ?? touchStartY
      const dy = touchStartY - endY
      if (Math.abs(dy) > 40) advance(dy > 0 ? 1 : -1)
    }

    root.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    root.addEventListener('touchstart', onTouchStart, { passive: true })
    root.addEventListener('touchend', onTouchEnd, { passive: true })

    return () => {
      root.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      root.removeEventListener('touchstart', onTouchStart)
      root.removeEventListener('touchend', onTouchEnd)
    }
  }, [N])

  return (
    <section ref={rootRef} className="rfth" aria-label="RTFCT narrative prologue" aria-roledescription="carousel">
      <HeroKeyframes />
      <style dangerouslySetInnerHTML={{ __html: SLIDER_CSS }} />

      {/* Slide selectors — pure-CSS containment. Slide 1 is checked by default. */}
      {SLIDES.map((s, i) => (
        <input
          key={s.id}
          ref={(el) => {
            inputRefs.current[i] = el
          }}
          type="radio"
          name="rfth-slide"
          id={`rfth-r-${s.id}`}
          className="rfth-input"
          defaultChecked={i === 0}
          aria-label={`Slide ${s.id} of ${N}: ${s.headline}`}
        />
      ))}

      {/* Slides — exactly one is visible at a time via CSS :checked. */}
      <div className="rfth-slides">
        {SLIDES.map((s) => {
          const copyLeft = s.id % 2 === 1
          return (
            <article key={s.id} className="rfth-slide" aria-label={`${s.id} of ${N}: ${s.headline}`}>
              <div className="flex flex-col lg:grid lg:grid-cols-2 w-full h-full">
                <div className={`h-1/2 lg:h-full ${copyLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Copy s={s} />
                </div>
                <div className={`h-1/2 lg:h-full ${copyLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="w-full h-full flex items-center justify-center px-6 py-10">
                    <HeroVisual visual={s.visual} />
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Center divider (desktop) */}
      <div className="rfth-divider" />

      {/* Right rail: ONE counter, then 9 dots, then PRODUCT / BYPASS. */}
      <div className="rfth-controls">
        <div className="rfth-counter font-montserrat" aria-hidden="true">
          {SLIDES.map((s) => (
            <span key={s.id} className="rfth-count">
              {String(s.id).padStart(2, '0')}
            </span>
          ))}
          <span className="rfth-count-sep">/</span>
          <span className="rfth-count-total">{String(N).padStart(2, '0')}</span>
        </div>

        <div className="rfth-dots" aria-label="Slide navigation">
          {SLIDES.map((s) => (
            <label
              key={s.id}
              className="rfth-dot"
              htmlFor={`rfth-r-${s.id}`}
              aria-label={`Go to slide ${s.id}`}
            >
              <span className="rfth-dot-mark" aria-hidden="true" />
            </label>
          ))}
        </div>

        <div className="rfth-actions font-montserrat">
          <a className="rfth-action" href="/product">PRODUCT</a>
          <a className="rfth-action rfth-action-bypass" href="/product">BYPASS</a>
        </div>
      </div>

      {/* Chrome — wordmarks live in the fixed header / footer, never inline. */}
      <div className="rfth-chrome rfth-chrome-top">
        <a href="/" className="pl-6" style={{ pointerEvents: 'auto' }} aria-label="RTFCT home">
          <img
            src="/assets/slides/RFT-wordmark-white.svg"
            alt="RTFCT"
            className="h-[clamp(38px,5.5vw,60px)] max-h-full w-auto max-w-[55vw] object-contain"
            style={{ filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.14))' }}
          />
        </a>
      </div>
      <div className="rfth-chrome rfth-chrome-bottom">
        <img
          src="/assets/slides/CIV-wordmark-white.svg"
          alt="CIVITAS"
          className="ml-6 h-[clamp(48px,7vw,80px)] max-h-full w-auto max-w-[70vw] object-contain"
          style={{ filter: 'drop-shadow(0 0 14px rgba(255,255,255,0.1))' }}
        />
      </div>
    </section>
  )
}
