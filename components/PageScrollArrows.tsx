'use client'

import { useCallback, useEffect, useState } from 'react'

/**
 * Site-wide scrollbar replacement: the native bar is hidden and the page is
 * driven by one arrow at the top right and one at the bottom right, each
 * present only while there is page left to travel in that direction. White at
 * rest, gold on hover.
 */
export default function PageScrollArrows(): JSX.Element | null {
  const [travel, setTravel] = useState({ up: false, down: false })

  useEffect(() => {
    const measure = (): void => {
      const doc = document.documentElement
      const slack = doc.scrollHeight - window.innerHeight
      const top = window.scrollY
      setTravel({ up: slack > 8 && top > 8, down: slack > 8 && top < slack - 8 })
    }

    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(document.body)
    return () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      observer?.disconnect()
    }
  }, [])

  const step = useCallback((direction: 1 | -1): void => {
    window.scrollBy({
      top: direction * window.innerHeight * 0.82,
      behavior: 'smooth',
    })
  }, [])

  if (!travel.up && !travel.down) return null

  return (
    <>
      {travel.up ? (
        <button
          type="button"
          className="rft-page-step rft-page-step-up"
          aria-label="Scroll up"
          onClick={() => step(-1)}
        >
          <Chevron up />
        </button>
      ) : null}
      {travel.down ? (
        <button
          type="button"
          className="rft-page-step rft-page-step-down"
          aria-label="Scroll down"
          onClick={() => step(1)}
        >
          <Chevron />
        </button>
      ) : null}
    </>
  )
}

function Chevron({ up }: { up?: boolean }): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d={up ? 'M5 15l7-7 7 7' : 'M5 9l7 7 7-7'} strokeLinecap="square" />
    </svg>
  )
}
