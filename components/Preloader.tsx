"use client"
import { useEffect, useRef, useState } from 'react'

const LETTERS = [
  { char: 'R', weight: 140 },
  { char: 'T', weight: 220 },
  { char: 'F', weight: 300 },
  { char: 'C', weight: 380 },
  { char: 'T', weight: 460 },
]
const LETTER_MS = 130
const HOLD_MS = 500
const EXIT_MS = 700

interface Props { onComplete?: () => void }

export default function Preloader({ onComplete }: Props) {
  const [lit, setLit] = useState(-1)
  const [out, setOut] = useState(false)
  const cb = useRef(onComplete)
  useEffect(() => { cb.current = onComplete }, [onComplete])

  useEffect(() => {
    const ids: ReturnType<typeof setTimeout>[] = []
    LETTERS.forEach((_, i) => {
      ids.push(setTimeout(() => setLit(i), i * LETTER_MS))
    })
    ids.push(setTimeout(() => {
      setOut(true)
      setTimeout(() => cb.current?.(), EXIT_MS)
    }, LETTERS.length * LETTER_MS + HOLD_MS))
    return () => ids.forEach(clearTimeout)
  }, [])

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#0f1f2a] flex items-center justify-center"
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
              color: i <= lit ? '#e6ce7e' : '#0f1f2a',
              textShadow: i <= lit ? '0 0 60px rgba(230,206,126,0.25)' : 'none',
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