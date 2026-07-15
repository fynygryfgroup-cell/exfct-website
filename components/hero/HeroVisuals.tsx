// RFT-156 — Homepage hero visuals for the 9-Sovereign slider.
//
// LOCKED palette (this hero runs its own system, distinct from the site-wide
// Prague tokens — see scripts/style-audit.mjs hero allowlist):
//   Black  #000000  · field
//   Gold   #D4AF37  · structure, headlines, light beams
//   Green  #39FF14  · active states, data points, accents
//   White  #FFFFFF  · structural lines, secondary geometry
//
// Every visual is pure CSS/SVG. No raster, no Lottie, no Canvas. Animation is
// slow and meditative; all motion is disabled under prefers-reduced-motion.

const GOLD = '#D4AF37'
const GREEN = '#39FF14'
const WHITE = '#FFFFFF'

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div
      className="w-full h-full relative overflow-hidden flex items-center justify-center bg-[#000000]"
      role="img"
      aria-label={label}
    >
      {children}
    </div>
  )
}

// SLIDE 1 — The Hollow Stage: a golden curtain of light casting two
// contradictory shadows (one rigid, one organic) on an invisible floor.
export function HollowStage() {
  return (
    <Frame label="A golden curtain of light descending into a black void, casting two contradictory shadows">
      <svg viewBox="0 0 400 400" className="w-[78%] max-w-[420px]" aria-hidden="true">
        <defs>
          <linearGradient id="hvStageCurtain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0" />
            <stop offset="35%" stopColor={GOLD} stopOpacity="0.9" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <g style={{ mixBlendMode: 'screen' }}>
          <rect className="hv-anim hv-stage-curtain" x="192" y="0" width="16" height="300" fill="url(#hvStageCurtain)" />
        </g>
        {/* Rigid, geometric shadow */}
        <polygon className="hv-anim hv-stage-shadow-a" points="150,300 250,300 285,330 115,330" fill={GOLD} fillOpacity="0.14" />
        {/* Organic, chaotic shadow */}
        <path
          className="hv-anim hv-stage-shadow-b"
          d="M120 315 C150 300 180 340 210 320 C240 302 275 338 290 322 C300 335 250 355 200 352 C150 349 110 340 120 315 Z"
          fill={WHITE}
          fillOpacity="0.08"
        />
      </svg>
    </Frame>
  )
}

// SLIDE 2 — The Temporal Fold: an impossible cube, one solid gold face, the
// opposite a rotating ghostly wireframe, membrane breathing between them.
export function TemporalFold() {
  return (
    <Frame label="A golden impossible cube with a solid face and a rotating wireframe face folding space">
      <svg viewBox="0 0 400 400" className="w-[68%] max-w-[380px]" aria-hidden="true">
        {/* Membrane between the faces */}
        <polygon className="hv-anim hv-fold-membrane" points="150,150 250,150 290,190 110,190" fill={GOLD} fillOpacity="0.05" style={{ transformOrigin: '200px 200px' }} />
        {/* Solid gold face (fixed) */}
        <rect x="110" y="190" width="140" height="140" fill={GOLD} fillOpacity="0.85" />
        {/* Rotating wireframe face */}
        <g className="hv-anim hv-fold-wire" style={{ transformOrigin: '200px 200px' }} fill="none" stroke={GOLD} strokeWidth="1.2" strokeOpacity="0.6">
          <rect x="150" y="70" width="140" height="140" />
          <line x1="150" y1="70" x2="110" y2="190" />
          <line x1="290" y1="70" x2="250" y2="190" />
          <line x1="150" y1="210" x2="110" y2="330" />
          <line x1="290" y1="210" x2="250" y2="330" />
        </g>
      </svg>
    </Frame>
  )
}

// SLIDE 3 — The Indelible Ripple: a neon-green drop frozen mid-expansion on
// black water, its center pulsing with a slow heartbeat.
export function IndelibleRipple() {
  const rings = [40, 78, 116, 154]
  return (
    <Frame label="Neon-green ripples frozen mid-expansion on black water, the center pulsing like a heartbeat">
      <svg viewBox="0 0 400 400" className="w-[80%] max-w-[440px]" aria-hidden="true">
        <g style={{ mixBlendMode: 'screen' }}>
          {rings.map((r, i) => (
            <circle
              key={r}
              className="hv-anim hv-ripple-ring"
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke={GREEN}
              strokeWidth={2.2 - i * 0.4}
              strokeOpacity={0.55 - i * 0.11}
              style={{ transformOrigin: '200px 200px', animationDelay: `${i * 0.4}s` }}
            />
          ))}
          <circle className="hv-anim hv-ripple-core" cx="200" cy="200" r="9" fill={GREEN} style={{ transformOrigin: '200px 200px' }} />
        </g>
      </svg>
    </Frame>
  )
}

// SLIDE 4 — The Moiré Field: two golden line-grids rotating in opposite
// directions, their interference the only visible structure.
export function MoireField() {
  const lines = Array.from({ length: 22 })
  const Grid = () => (
    <g stroke={GOLD} strokeWidth="0.8" strokeOpacity="0.5">
      {lines.map((_, i) => (
        <line key={i} x1={i * 20} y1="-100" x2={i * 20} y2="500" />
      ))}
    </g>
  )
  return (
    <Frame label="Two golden grids intersecting at shifting angles, forming an unstable moiré interference pattern">
      <svg viewBox="0 0 400 400" className="w-[86%] max-w-[460px]" aria-hidden="true">
        <g style={{ mixBlendMode: 'screen' }}>
          <g className="hv-anim hv-moire-a" style={{ transformOrigin: '200px 200px' }}><Grid /></g>
          <g className="hv-anim hv-moire-b" style={{ transformOrigin: '200px 200px' }}><Grid /></g>
        </g>
      </svg>
    </Frame>
  )
}

// SLIDE 5 — The Golden Event Horizon: a black sphere ringed by a thin, blinding
// gold accretion disk that spirals and warps space around it.
export function EventHorizon() {
  return (
    <Frame label="A black sphere ringed by a thin blinding gold accretion disk warping the space around it">
      <svg viewBox="0 0 400 400" className="w-[82%] max-w-[440px]" aria-hidden="true">
        <defs>
          <radialGradient id="hvHorizonDisk" cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor={GOLD} stopOpacity="0" />
            <stop offset="82%" stopColor={GOLD} stopOpacity="0.95" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
          </radialGradient>
        </defs>
        <g style={{ mixBlendMode: 'screen' }}>
          <g className="hv-anim hv-horizon-disk" style={{ transformOrigin: '200px 200px' }}>
            <ellipse cx="200" cy="200" rx="150" ry="44" fill="none" stroke="url(#hvHorizonDisk)" strokeWidth="14" />
            <ellipse cx="200" cy="200" rx="150" ry="44" fill="none" stroke={GOLD} strokeWidth="1" strokeOpacity="0.9" transform="rotate(8 200 200)" />
          </g>
        </g>
        <circle cx="200" cy="200" r="70" fill="#000000" />
        <circle cx="200" cy="200" r="70" fill="none" stroke={GOLD} strokeWidth="1" strokeOpacity="0.5" />
      </svg>
    </Frame>
  )
}

// SLIDE 6 — The Quantum Cascade: one point of green light propagating through a
// dark crystalline lattice, splitting binary at each intersection.
export function QuantumCascade() {
  // Binary tree of nodes across 5 depths.
  const levels = 5
  const nodes: { x: number; y: number; delay: number }[] = []
  const edges: { x1: number; y1: number; x2: number; y2: number; delay: number }[] = []
  for (let d = 0; d < levels; d++) {
    const count = 2 ** d
    const y = 40 + (d * 320) / (levels - 1)
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count) * 400
      const delay = d * 0.8
      nodes.push({ x, y, delay })
      if (d < levels - 1) {
        const ny = 40 + ((d + 1) * 320) / (levels - 1)
        const nc = 2 ** (d + 1)
        for (const c of [i * 2, i * 2 + 1]) {
          const nx = ((c + 0.5) / nc) * 400
          edges.push({ x1: x, y1: y, x2: nx, y2: ny, delay: delay + 0.4 })
        }
      }
    }
  }
  return (
    <Frame label="A single point of green light splitting through a dark crystalline lattice into an infinite cascade">
      <svg viewBox="0 0 400 400" className="w-[86%] max-w-[460px]" aria-hidden="true">
        <g stroke={WHITE} strokeOpacity="0.06" strokeWidth="0.6">
          {edges.map((e, i) => (
            <line key={`b${i}`} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} />
          ))}
        </g>
        <g style={{ mixBlendMode: 'screen' }} stroke={GREEN} strokeWidth="1.1">
          {edges.map((e, i) => (
            <line key={`g${i}`} className="hv-anim hv-cascade-edge" x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} style={{ animationDelay: `${e.delay}s` }} />
          ))}
        </g>
        <g style={{ mixBlendMode: 'screen' }} fill={GREEN}>
          {nodes.map((n, i) => (
            <circle key={`n${i}`} className="hv-anim hv-cascade-node" cx={n.x} cy={n.y} r="2.4" style={{ animationDelay: `${n.delay}s` }} />
          ))}
        </g>
      </svg>
    </Frame>
  )
}

// SLIDE 7 — The Phosphorescent Trail: a golden beam through a dark viscous
// medium, accumulating a permanent glowing residue behind it.
export function PhosphorescentTrail() {
  return (
    <Frame label="A golden beam travelling through a dark medium, leaving an accumulating phosphorescent trail">
      <svg viewBox="0 0 400 400" className="w-[86%] max-w-[460px]" aria-hidden="true">
        <defs>
          <linearGradient id="hvTrailResidue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={GOLD} stopOpacity="0.05" />
            <stop offset="100%" stopColor={GOLD} stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <g style={{ mixBlendMode: 'screen' }}>
          <rect className="hv-anim hv-trail-residue" x="40" y="196" width="320" height="8" fill="url(#hvTrailResidue)" style={{ transformOrigin: '40px 200px' }} />
          <circle className="hv-anim hv-trail-beam" cx="40" cy="200" r="7" fill={GOLD} />
        </g>
      </svg>
    </Frame>
  )
}

// SLIDE 8 — The Mirage and the Monolith: a flickering white ghost tower beside
// a solid black monolith with gold veins, whose real shadow grows.
export function MirageMonolith() {
  return (
    <Frame label="A flickering white ghost tower beside a solid black monolith veined with gold, casting a growing shadow">
      <svg viewBox="0 0 400 400" className="w-[80%] max-w-[440px]" aria-hidden="true">
        {/* Growing real shadow of the monolith */}
        <polygon className="hv-anim hv-mono-shadow" points="228,330 300,330 360,352 208,352" fill="#000000" fillOpacity="0.9" style={{ transformOrigin: '228px 340px' }} />
        {/* Mirage / ghost tower */}
        <g className="hv-anim hv-mirage" style={{ mixBlendMode: 'screen' }} fill="none" stroke={WHITE} strokeWidth="1.2" strokeOpacity="0.5">
          <rect x="70" y="120" width="70" height="210" />
          <line x1="70" y1="165" x2="140" y2="165" />
          <line x1="70" y1="210" x2="140" y2="210" />
          <line x1="70" y1="255" x2="140" y2="255" />
          <line x1="70" y1="300" x2="140" y2="300" />
        </g>
        {/* Solid monolith with gold veins */}
        <rect x="228" y="90" width="76" height="240" fill="#000000" stroke={GOLD} strokeWidth="1" strokeOpacity="0.5" />
        <g stroke={GOLD} strokeWidth="1" strokeOpacity="0.7">
          <line x1="248" y1="90" x2="256" y2="330" />
          <line x1="284" y1="90" x2="276" y2="330" />
          <line x1="266" y1="140" x2="266" y2="290" />
        </g>
      </svg>
    </Frame>
  )
}

// SLIDE 9 — The Convergence Singularity: golden lines of force drifting toward
// a central aperture that absorbs gold and re-emits neon green.
export function ConvergenceSingularity() {
  const rays = Array.from({ length: 24 })
  return (
    <Frame label="Golden lines of force converging on a central aperture that re-emits neon-green light">
      <svg viewBox="0 0 400 400" className="w-[86%] max-w-[460px]" aria-hidden="true">
        <g className="hv-anim hv-converge" style={{ mixBlendMode: 'screen', transformOrigin: '200px 200px' }} stroke={GOLD} strokeWidth="0.9" strokeOpacity="0.5">
          {rays.map((_, i) => {
            const a = (i / rays.length) * Math.PI * 2
            return <line key={i} x1={200 + Math.cos(a) * 200} y1={200 + Math.sin(a) * 200} x2={200 + Math.cos(a) * 60} y2={200 + Math.sin(a) * 60} />
          })}
        </g>
        <circle cx="200" cy="200" r="46" fill="#000000" />
        <g style={{ mixBlendMode: 'screen' }}>
          <circle className="hv-anim hv-aperture" cx="200" cy="200" r="26" fill="none" stroke={GREEN} strokeWidth="3" style={{ transformOrigin: '200px 200px' }} />
          <circle className="hv-anim hv-aperture" cx="200" cy="200" r="10" fill={GREEN} style={{ transformOrigin: '200px 200px', animationDelay: '0.4s' }} />
        </g>
      </svg>
    </Frame>
  )
}

export type HeroVisualKey =
  | 'hollow-stage'
  | 'temporal-fold'
  | 'indelible-ripple'
  | 'moire-field'
  | 'event-horizon'
  | 'quantum-cascade'
  | 'phosphorescent-trail'
  | 'mirage-monolith'
  | 'convergence-singularity'

export function HeroVisual({ visual }: { visual: HeroVisualKey }) {
  switch (visual) {
    case 'hollow-stage': return <HollowStage />
    case 'temporal-fold': return <TemporalFold />
    case 'indelible-ripple': return <IndelibleRipple />
    case 'moire-field': return <MoireField />
    case 'event-horizon': return <EventHorizon />
    case 'quantum-cascade': return <QuantumCascade />
    case 'phosphorescent-trail': return <PhosphorescentTrail />
    case 'mirage-monolith': return <MirageMonolith />
    case 'convergence-singularity': return <ConvergenceSingularity />
  }
}

// Shared, meditative keyframes. Rendered once by the slider. Global so the
// class-based animations reach the SVG elements above. Motion is fully disabled
// under prefers-reduced-motion.
export function HeroKeyframes() {
  return (
    <style jsx global>{`
      @media (prefers-reduced-motion: no-preference) {
        .hv-stage-curtain { animation: hvStageCurtain 9s ease-in-out infinite; }
        .hv-stage-shadow-a { animation: hvPulseA 5s ease-in-out infinite; }
        .hv-stage-shadow-b { animation: hvPulseB 5s ease-in-out infinite; }
        .hv-fold-wire { animation: hvSpin 46s linear infinite; }
        .hv-fold-membrane { animation: hvBreathe 7s ease-in-out infinite; }
        .hv-ripple-ring { animation: hvRipple 6s ease-in-out infinite; }
        .hv-ripple-core { animation: hvHeartbeat 2.4s ease-in-out infinite; }
        .hv-moire-a { animation: hvSpin 60s linear infinite; }
        .hv-moire-b { animation: hvSpinRev 60s linear infinite; }
        .hv-horizon-disk { animation: hvSpin 40s linear infinite; }
        .hv-cascade-edge { animation: hvCascade 8s ease-in-out infinite; }
        .hv-cascade-node { animation: hvCascade 8s ease-in-out infinite; }
        .hv-trail-residue { animation: hvTrailGrow 6s ease-in-out infinite; }
        .hv-trail-beam { animation: hvBeam 6s ease-in-out infinite; }
        .hv-mirage { animation: hvFlicker 7s steps(1, end) infinite; }
        .hv-mono-shadow { animation: hvShadowGrow 12s ease-in-out infinite; }
        .hv-converge { animation: hvSpin 90s linear infinite; }
        .hv-aperture { animation: hvHeartbeat 3.2s ease-in-out infinite; }
      }
      @keyframes hvStageCurtain {
        0%, 100% { transform: translateX(-4px); opacity: 0.8; }
        50% { transform: translateX(4px); opacity: 1; }
      }
      @keyframes hvPulseA { 0%, 100% { opacity: 0.06; } 50% { opacity: 0.2; } }
      @keyframes hvPulseB { 0%, 100% { opacity: 0.14; } 50% { opacity: 0.03; } }
      @keyframes hvSpin { to { transform: rotate(360deg); } }
      @keyframes hvSpinRev { to { transform: rotate(-360deg); } }
      @keyframes hvBreathe { 0%, 100% { transform: scaleY(0.9); opacity: 0.04; } 50% { transform: scaleY(1.15); opacity: 0.09; } }
      @keyframes hvRipple { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03); } }
      @keyframes hvHeartbeat { 0%, 100% { opacity: 0.5; transform: scale(0.9); } 45% { opacity: 1; transform: scale(1.08); } }
      @keyframes hvCascade { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
      @keyframes hvTrailGrow { 0% { transform: scaleX(0); opacity: 0.15; } 60% { transform: scaleX(1); opacity: 0.6; } 100% { transform: scaleX(1); opacity: 0.35; } }
      @keyframes hvBeam { 0% { transform: translateX(0); } 60% { transform: translateX(320px); } 100% { transform: translateX(320px); } }
      @keyframes hvFlicker { 0%, 42%, 60%, 100% { opacity: 0.5; } 45%, 58% { opacity: 0.08; } 80% { opacity: 0.28; } }
      @keyframes hvShadowGrow { 0%, 100% { transform: scaleX(0.7); opacity: 0.6; } 50% { transform: scaleX(1.12); opacity: 1; } }
    `}</style>
  )
}
