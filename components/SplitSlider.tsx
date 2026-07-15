"use client"
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { HeroKeyframes, HeroVisual, type HeroVisualKey } from './hero/HeroVisuals'

// RFT-156 — The 9-Sovereign hero. A meditative narrative prologue that lands
// the visitor in the problem before they scroll. Slide 9 is a hard cut to the
// static /product sub-homepage: no drawer morph, the slider unmounts cleanly.
//
// Locked palette (this hero owns its own system, distinct from the site-wide
// Prague tokens — see scripts/style-audit.mjs hero allowlist):
//   Black #000000 · Gold #D4AF37 · Neon Green #39FF14 · White #FFFFFF

const EASE = 'cubic-bezier(0.65,0,0.35,1)'
const DURATION = 1100

interface Slide {
  id: number
  headline: string
  subhead: string
  visual: HeroVisualKey
  cta?: { text: string; href: string }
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
    subhead: 'Structural compliance as infrastructure. Not a dashboard. Not a document.',
    visual: 'convergence-singularity',
    cta: { text: 'ENTER THE ARCHITECTURE', href: '/product' },
  },
]

function Copy({ s, onEnter }: { s: Slide; onEnter?: () => void }) {
  return (
    <div className="w-full h-full flex items-center justify-center px-8 lg:px-16 pt-24 pb-28">
      <div className="w-full max-w-md">
        <p className="font-montserrat text-[10px] tracking-[0.28em] text-[#39FF14] uppercase mb-6">
          {String(s.id).padStart(2, '0')} / 09
        </p>
        <h2 className="font-montserrat uppercase text-[clamp(1.8rem,3.2vw,3rem)] font-light text-[#FFFFFF] leading-[1.1] mb-6">
          {s.headline}
        </h2>
        <p className="font-montserrat text-[clamp(1rem,1.6vw,1.3rem)] font-light text-[#FFFFFF]/70 leading-relaxed">
          {s.subhead}
        </p>
        {s.cta && (
          <button
            type="button"
            onClick={onEnter}
            className="mt-10 inline-flex items-center gap-3 font-montserrat text-[11px] tracking-[0.2em] uppercase text-[#D4AF37] border border-[#D4AF37]/40 px-8 py-4 transition-colors duration-500 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]"
          >
            {s.cta.text}
            <span className="opacity-60 text-base leading-none">&rarr;</span>
          </button>
        )}
      </div>
    </div>
  )
}

function Visual({ s }: { s: Slide }) {
  return (
    <div className="w-full h-full flex items-center justify-center px-6 py-10">
      <HeroVisual visual={s.visual} />
    </div>
  )
}

export default function SplitSlider() {
  const N = SLIDES.length
  const [cur, setCur] = useState(0)
  const [anim, setAnim] = useState(false)
  const [exiting, setExiting] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lock = useRef(false)
  const ty0 = useRef(0)
  const router = useRouter()

  // Hard cut to the static /product sub-homepage. The slider unmounts; no
  // drawer morph, no history.pushState. A short fade covers the route swap.
  const enterArchitecture = useCallback(() => {
    if (exiting) return
    setExiting(true)
    setTimeout(() => router.push('/product'), 420)
  }, [exiting, router])

  const goTo = useCallback((idx: number) => {
    if (lock.current || exiting || idx === cur || idx < 0 || idx >= N) return
    lock.current = true
    setAnim(true)
    setCur(idx)
    setTimeout(() => { lock.current = false; setAnim(false) }, DURATION + 60)
  }, [cur, N, exiting])

  const advance = useCallback((dir: number) => {
    if (exiting) return
    goTo(cur + dir)
  }, [exiting, cur, goTo])

  useEffect(() => {
    const h = (e: WheelEvent) => {
      if (menuOpen) return
      e.preventDefault()
      advance(e.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('wheel', h, { passive: false })
    return () => window.removeEventListener('wheel', h)
  }, [advance, menuOpen])

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (menuOpen) return
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) advance(1)
      if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) advance(-1)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [advance, menuOpen])

  const trackStyle = {
    transform: `translateY(${-cur * 100}vh)`,
    transition: anim ? `transform ${DURATION}ms ${EASE}` : 'none',
    willChange: 'transform' as const,
  }

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-[#000000]"
      style={{ opacity: exiting ? 0 : 1, transition: `opacity 400ms ${EASE}` }}
      onTouchStart={e => { ty0.current = e.touches[0].clientY }}
      onTouchEnd={e => {
        if (menuOpen) return
        const d = ty0.current - e.changedTouches[0].clientY
        if (Math.abs(d) > 50) advance(d > 0 ? 1 : -1)
      }}
    >
      <HeroKeyframes />

      {/* Slide track — one full-viewport section per slide */}
      <div style={trackStyle}>
        {SLIDES.map((s) => {
          const copyLeft = s.id % 2 === 1 // odd slides: copy left, image right
          return (
            <section key={s.id} className="w-full h-screen">
              <div className="flex flex-col lg:grid lg:grid-cols-2 w-full h-full">
                <div className={`h-1/2 lg:h-full ${copyLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Copy s={s} onEnter={enterArchitecture} />
                </div>
                <div className={`h-1/2 lg:h-full ${copyLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                  <Visual s={s} />
                </div>
              </div>
            </section>
          )
        })}
      </div>

      {/* Center divider (desktop) */}
      <div className="hidden lg:block absolute inset-y-0 left-1/2 w-px bg-[#D4AF37]/15 z-10 pointer-events-none" />

      {/* Navigation dots */}
      <div
        className="absolute z-40 flex flex-col items-center gap-3.5"
        style={{ right: '28px', top: '50%', transform: 'translateY(-50%)' }}
        aria-label="Slide navigation"
      >
        {SLIDES.map((s, i) => {
          const isActive = i === cur
          return (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}: ${s.headline}`}
              aria-current={isActive}
              className="group flex items-center justify-center"
            >
              <span
                className="block rounded-full transition-all duration-500 group-hover:bg-[#D4AF37]"
                style={{
                  width: isActive ? '8px' : '5px',
                  height: isActive ? '8px' : '5px',
                  backgroundColor: isActive ? '#39FF14' : 'rgba(255,255,255,0.3)',
                  boxShadow: isActive ? '0 0 10px rgba(57,255,20,0.6)' : 'none',
                }}
              />
            </button>
          )
        })}
      </div>

      {/* Slide counter */}
      <div
        className="absolute bottom-[132px] right-7 z-40 font-montserrat text-[10px] tracking-[0.1em] text-[#FFFFFF]/30 select-none"
        aria-label={`Slide ${cur + 1} of ${N}`}
        aria-live="polite"
      >
        <span className="text-[#39FF14]">{String(cur + 1).padStart(2, '0')}</span>
        <span className="mx-2 opacity-50">/</span>
        <span>{String(N).padStart(2, '0')}</span>
      </div>

      {/* Menu affordance */}
      <button
        onClick={() => setMenuOpen(true)}
        className="absolute z-40 top-[calc(50%+150px)] right-[22px] font-montserrat text-[10px] tracking-[0.18em] uppercase px-3 py-2 rounded-full text-[#FFFFFF]/70 hover:text-[#D4AF37] transition-colors duration-300"
        style={{ writingMode: 'vertical-rl', border: '1px solid rgba(212,175,55,0.2)' }}
        aria-label="Open navigation menu"
      >
        MENU
      </button>

      {/* Universal frame — pinned top/bottom wordmarks */}
      <div
        className="fixed top-0 left-0 right-0 h-[96px] z-30 flex items-start pointer-events-none"
        style={{ background: 'rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}
      >
        <a href="/" className="pointer-events-auto pl-6" aria-label="RTFCT home">
          <img
            src="/assets/slides/RFT-wordmark-white.svg"
            alt="RTFCT"
            className="h-[67px] max-h-[67px] w-auto"
            style={{ filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.14))' }}
          />
        </a>
      </div>
      <div
        className="fixed bottom-0 left-0 right-0 h-[120px] z-30 flex items-end pointer-events-none"
        style={{ background: 'rgba(0,0,0,0.4)', borderTop: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}
      >
        <img
          src="/assets/slides/CIV-wordmark-white.svg"
          alt="CIVITAS"
          className="ml-6 h-[86px] max-h-[86px] w-auto"
          style={{ filter: 'drop-shadow(0 0 14px rgba(255,255,255,0.1))' }}
        />
      </div>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.94)', backdropFilter: 'blur(6px)' }}
          onClick={() => setMenuOpen(false)}
        >
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-8 right-8 font-montserrat text-[11px] tracking-[0.18em] uppercase text-[#FFFFFF]/60 hover:text-[#D4AF37]"
            aria-label="Close menu"
          >
            CLOSE ×
          </button>
          <nav className="flex flex-col items-center gap-7" onClick={(e) => e.stopPropagation()}>
            {[
              { label: 'PRODUCT', href: '/product' },
              { label: 'LOGIN', href: '/login' },
              { label: 'APPLY', href: '/vanguard' },
              { label: 'CONTACT', href: '/contact' },
              { label: 'VERTICALS', href: '/verticals' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-montserrat text-[clamp(1.8rem,4vw,3rem)] tracking-[0.06em] text-[#FFFFFF]/80 hover:text-[#D4AF37] transition-colors duration-300"
                style={{ fontWeight: 300 }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  )
}
