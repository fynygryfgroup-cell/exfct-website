"use client"

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const CTA_SELECTOR = '.prague-btn, .prague-btn-bone, .prague-btn-light'
const REVEALED = 'rft-cta-revealed'
const STAGGER_MS = 100

// Scroll-triggered CTA entrance. Buttons rest at opacity 0 / translateY(20px)
// and settle into place as their section enters the viewport, staggered so a
// row of CTAs arrives in sequence rather than all at once.
//
// The resting state is gated behind the `rft-cta-armed` body class, which only
// this component sets: without scripting, or with reduced motion requested,
// every button renders in its final state.
export default function CtaReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.body.classList.add('rft-cta-armed')

    let batch = 0
    let batchStartedAt = 0

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue

          const now = performance.now()
          // Entries arriving within one stagger window belong to the same
          // viewport and are sequenced; a later arrival restarts the count.
          if (now - batchStartedAt > STAGGER_MS * 4) {
            batch = 0
            batchStartedAt = now
          }

          const button = entry.target as HTMLElement
          button.style.transitionDelay = `${batch * STAGGER_MS}ms`
          button.classList.add(REVEALED)
          batch += 1
          observer.unobserve(button)
        }
      },
      { threshold: 0.15 },
    )

    document.querySelectorAll<HTMLElement>(CTA_SELECTOR).forEach((button) => {
      observer.observe(button)
    })

    return () => observer.disconnect()
  }, [pathname])

  return null
}
