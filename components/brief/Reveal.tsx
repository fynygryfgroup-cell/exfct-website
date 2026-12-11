'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Fades a section in as it enters the viewport. Content is visible from the
 * first paint (nothing is hidden until JS runs); the animation class is only
 * added once the observer fires, and never under `prefers-reduced-motion`.
 */
export default function Reveal({
  children,
  className,
  as = 'section',
}: {
  children: React.ReactNode
  className?: string
  as?: 'section' | 'div'
}) {
  const node = useRef<HTMLElement | null>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const element = node.current
    if (!element) return
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true)
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const setNode = (element: HTMLElement | null): void => {
    node.current = element
  }
  const classes = [className, revealed ? 'rft-brief-reveal' : null]
    .filter(Boolean)
    .join(' ')

  if (as === 'div') {
    return (
      <div ref={setNode} className={classes}>
        {children}
      </div>
    )
  }
  return (
    <section ref={setNode} className={classes}>
      {children}
    </section>
  )
}
