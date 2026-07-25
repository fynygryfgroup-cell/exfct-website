"use client"
import { useEffect, useRef, useState } from 'react'

const LETTERS = [
  { char: 'R', weight: 100 },
  { char: 'T', weight: 200 },
  { char: 'F', weight: 300 },
  { char: 'C', weight: 300 },
  { char: 'T', weight: 400 },
]
const LETTER_MS = 130
const SWEEPS = 3
const SWEEP_GAP_MS = 180
const HOLD_MS = 500
const EXIT_MS = 700
const SWEEP_MS = LETTERS.length * LETTER_MS + SWEEP_GAP_MS

interface Props { onComplete?: () => void }

export default function Preloader({ onComplete }: Props) {
  const [lit, setLit] = useState(-1)
  const [out, setOut] = useState(false)
  const cb = useRef(onComplete)
  useEffect(() => { cb.current = onComplete }, [onComplete])

  // The RTFCT intro animation is the ONLY frameless surface. Hide the universal
  // Prague top/bottom bars while it holds the screen, then release them as the
  // intro lifts away so the frame locks in behind the SplitSlider.
  useEffect(() => {
    document.body.classList.add('rft-hero-intro')
    const ids: ReturnType<typeof setTimeout>[] = []
    // RTFCT writes itself across the screen three times before the intro lifts.
    for (let sweep = 0; sweep < SWEEPS; sweep++) {
      const base = sweep * SWEEP_MS
      if (sweep > 0) ids.push(setTimeout(() => setLit(-1), base - SWEEP_GAP_MS / 2))
      LETTERS.forEach((_, i) => {
        ids.push(setTimeout(() => setLit(i), base + i * LETTER_MS))
      })
    }
    ids.push(setTimeout(() => {
      setOut(true)
      // Reveal the frame as the intro slides up, so the bars fade in beneath it.
      document.body.classList.remove('rft-hero-intro')
      setTimeout(() => cb.current?.(), EXIT_MS)
    }, (SWEEPS - 1) * SWEEP_MS + LETTERS.length * LETTER_MS + HOLD_MS))
    return () => {
      ids.forEach(clearTimeout)
      document.body.classList.remove('rft-hero-intro')
    }
  }, [])

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center"
      style={{
        transform: out ? 'translateY(-100%)' : 'translateY(0)',
        transition: out ? `transform ${EXIT_MS}ms cubic-bezier(0.77,0,0.175,1)` : 'none',
      }}
    >
      <div className="flex items-center gap-4 md:gap-8">
        {LETTERS.map((l, i) => (
          <span
            key={i}
            className="font-['Montserrat',sans-serif] text-7xl md:text-9xl select-none tracking-[0.15em]"
            style={{
              fontWeight: l.weight,
              color: i <= lit ? '#FFFFFF' : '#050505',
              textShadow: i <= lit ? '0 0 60px rgba(255,255,255,0.18)' : 'none',
              transition: 'color 60ms ease, text-shadow 60ms ease',
            }}
          >
            {l.char}
          </span>
        ))}
      </div>
    </div>
  )
}