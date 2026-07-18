import type { CSSProperties } from 'react'

// RTFCT text wordmark, rendered as live Montserrat text (variable font) so the
// letterforms are consistent everywhere the mark appears — left-frame chrome,
// slider chrome, etc. Default weights per the Visual Physics Canon: R/F/C = 400,
// both T = 460. Pass `uniformWeight` to render every letter at one weight (used
// by the slider chrome, which is a flat 400).
const LETTERS: { char: string; weight: number }[] = [
  { char: 'R', weight: 400 },
  { char: 'T', weight: 460 },
  { char: 'F', weight: 400 },
  { char: 'C', weight: 400 },
  { char: 'T', weight: 460 },
]

interface WordmarkProps {
  className?: string
  style?: CSSProperties
  /** Glyph color. Defaults to white per the Visual Physics Canon. */
  color?: string
  /** When set, every letter renders at this weight instead of the graduated set. */
  uniformWeight?: number
}

export default function Wordmark({ className = '', style, color = '#FFFFFF', uniformWeight }: WordmarkProps) {
  return (
    <span
      role="img"
      aria-label="RTFCT"
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
        color,
        lineHeight: 1,
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {LETTERS.map((l, i) => (
        <span key={i} aria-hidden="true" style={{ fontWeight: uniformWeight ?? l.weight }}>
          {l.char}
        </span>
      ))}
    </span>
  )
}
