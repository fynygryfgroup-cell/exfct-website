"use client"
import { useEffect, useRef, useState } from 'react'
import LatticePanel from '@/components/LatticePanel'

const EASE = 'cubic-bezier(0.77,0,0.175,1)'
const DURATION = 900

// The "final slide": /product opens with the same split-screen visual language
// as the homepage SplitSlider. The two halves converge into place on arrival
// (left from above, right from below), then normal page scroll flows into the
// static product sections below.
export default function ProductHeroSlide() {
  const [entered, setEntered] = useState(false)
  const [reduced, setReduced] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const id = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const scrollToNext = () => {
    const next = rootRef.current?.nextElementSibling
    if (next instanceof HTMLElement) {
      next.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const scrollToPricing = () => {
    document.getElementById('pricing-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const half = (y: string) => ({
    transform: reduced ? 'none' : (entered ? 'translateY(0)' : `translateY(${y})`),
    transition: reduced ? 'none' : `transform ${DURATION}ms ${EASE}`,
    willChange: 'transform' as const,
  })

  return (
    <section
      ref={rootRef}
      className="relative w-full min-h-screen overflow-hidden bg-[#0f1f2a]"
      aria-label="RTFCT Platform"
    >
      <div className="flex flex-col lg:flex-row w-full min-h-screen">
        {/* LEFT: narrative — arrives from above */}
        <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen" style={half('-100%')}>
          <div className="w-full h-full flex items-center justify-center px-8 lg:px-20 py-20">
            <div className="w-full max-w-md">
              <p className="font-montserrat text-[10px] tracking-[0.22em] text-[#355663] uppercase mb-6">
                THE RTFCT PLATFORM
              </p>
              <h1 className="font-montserrat text-[clamp(1.75rem,3.4vw,3.25rem)] font-light text-white leading-[1.12] mb-6">
                The infrastructure that makes AI accountability real.
              </h1>
              <p className="text-white/60 text-base lg:text-lg leading-relaxed font-light mb-9">
                Cryptographic evidence. Policy enforcement. Court-ready artifacts. Available now.
              </p>
              <button
                onClick={scrollToPricing}
                className="inline-flex items-center gap-3 font-montserrat text-[10px] tracking-[0.18em] uppercase text-[#e6ce7e] border border-[#e6ce7e]/25 px-7 py-3.5 transition-colors duration-300 hover:bg-[#e6ce7e]/5 hover:border-[#e6ce7e]/50"
              >
                REVIEW THE FULL SUITE
                <span className="opacity-50 text-base leading-none">&rarr;</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: panel — arrives from below */}
        <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen" style={half('100%')}>
          <LatticePanel />
        </div>
      </div>

      {/* Center divider, matching the SplitSlider seam (desktop only) */}
      <div className="hidden lg:block absolute inset-y-0 left-1/2 w-px bg-[#355663]/20 z-10 pointer-events-none" />

      {/* Scroll cue: releases into the static product sections below */}
      <button
        onClick={scrollToNext}
        aria-label="Continue to the platform overview"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#f5f0e8]/50 hover:text-[#e6ce7e] transition-colors duration-300"
      >
        <span className="font-montserrat text-[9px] tracking-[0.24em] uppercase">Continue</span>
        <span className="text-lg leading-none animate-bounce">&darr;</span>
      </button>
    </section>
  )
}
