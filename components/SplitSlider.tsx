"use client"
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import WaveTimeline from './WaveTimeline';
import LatticePanel from './LatticePanel';
import TerminalPanel from './TerminalPanel';
import EnforcementTimelinePanel from './EnforcementTimelinePanel';
import SovereignNav from './SovereignNav';
import AccessRail from './AccessRail';
import ProductSections from './ProductSections';
import { setSliderConverting } from './sliderConversion';

const EASE = 'cubic-bezier(0.77,0,0.175,1)'
const DURATION = 900

interface Slide {
  id: number
  label: string
  headline: string
  subhead?: string
  body: string
  cta: { text: string; href: string }
  panel: string
}

const SLIDES: Slide[] = [
  {
    id: 0,
    label: 'THE PARADIGM',
    headline: 'The era of aspirational governance is over.',
    body: 'Colorado SB 24-205. Texas TRAIGA. California AB 2013. EU AI Act Article 50 transparency begins August 2, 2026. The window for experimental, unregulated enterprise AI has closed.',
    cta: { text: 'UNDERSTAND THE RISK', href: '/product' },
    panel: 'photo-dawn',
  },
  {
    id: 1,
    label: 'THE COVERAGE STORM',
    headline: 'This is not a single deadline.',
    subhead: 'It is thirteen. And counting.',
    body: "Colorado's SB 24-205 is already in effect. Texas and California are next. And the EU AI Act applies to any AI system used in the EU, with fines up to €35M or 7% of revenue. Wave 1 arrives August 2, 2026. Wave 4 carries full EU enforcement through 2028.",
    cta: { text: 'MAP YOUR EXPOSURE', href: '/product' },
    panel: 'enforcement-timeline',
  },
  {
    id: 2,
    label: 'SIDECAR CAPTURE',
    headline: 'Sidecar Capture. The primary product.',
    body: 'A lightweight sidecar and SDK injector captures every AI interaction at the point of inference - no proxies, no latency. Each interaction is cryptographically signed and written to the VLT. This is the foundation everything else stands on.',
    cta: { text: 'SEE HOW CAPTURE WORKS', href: '/product' },
    panel: 'terminal',
  },
  {
    id: 3,
    label: 'THE VLT',
    headline: 'The storage layer. The 1,095-day anchor. Cryptographically sealed.',
    body: 'The Verified Ledger Technology is the storage layer beneath Sidecar Capture. It creates an immutable, court-ready record of every AI decision and response. Not a dashboard. Not a policy document. 1,095-day anchor - exceeding the EU AI Act maximum logging requirement for Annex I high-risk systems.',
    cta: { text: 'SEE THE VLT', href: '/product' },
    panel: 'lattice',
  },
  {
    id: 4,
    label: 'THE VERTICALS',
    headline: 'Built for industries where failure has consequences.',
    body: 'Healthcare. Legal. Finance. Government. Each vertical carries specific evidentiary and coverage requirements. RTFCT meets them structurally, not aspirationally.',
    cta: { text: 'FIND YOUR VERTICAL', href: '/verticals' },
    panel: 'verticals',
  },
  {
    id: 5,
    label: 'THE GLOBAL STANDARD',
    headline: "The EU AI Act isn't just European. It's everywhere.",
    body: 'The EU AI Act is the global benchmark for AI coverage. It applies to any AI system used in the EU - regardless of where your company is based. With fines up to €35M or 7% of global revenue, uncovered operation isn’t an option. RTFCT’s Sovereign + Interceptor EU delivers risk-tier classification (Annex I-III), conformity assessments (automated + audit-ready), GDPR AI provisions (data residency, consent management), and 1,095-day retention exceeding EU requirements.',
    cta: { text: 'SEE EU AI ACT COVERAGE', href: '/eu-coverage' },
    panel: 'eu-globe',
  },
  {
    id: 6,
    label: 'THE VANGUARD',
    headline: 'Founding status. Locked pricing. Direct influence.',
    body: "The Vanguard Cohort is an application-only consortium of seven General Counsels and CISOs who actively shape the Interceptor roadmap. Their front-line intelligence on enterprise AI breach attempts becomes the signal that keeps the infrastructure ahead of the regulatory curve. Members do not wait for the roadmap. They build it.",
    cta: { text: 'APPLY FOR VANGUARD', href: '/vanguard' },
    panel: 'photo-momentum',
  },
  {
    id: 7,
    label: 'THE INTERCEPTOR',
    headline: 'Real-time enforcement. US and EU. Now in pre-order.',
    body: 'Interceptor Core will cover all applicable US state AI laws. Interceptor EU will cover the EU AI Act’s high-risk provisions. Every request is logged to the VLT — allowed or held. Policy coverage checked at inference time. Cryptographic artifacts generated automatically. Not after the fact. Deploys Q4 2026.',
    cta: { text: 'PRE-ORDER INTERCEPTOR', href: '/interceptor' },
    panel: 'countdown',
  },
]

type PanelType = Slide['panel']

function TextContent({ s }: { s: Slide }) {
  return (
    <div className="w-full h-full flex items-center justify-center px-12 lg:px-20 bg-[#0f1f2a]">
      <div className="w-full max-w-md">
        <p className="font-montserrat text-[10px] tracking-[0.22em] text-[#c4a35a] uppercase mb-6">
          {s.label}
        </p>
        <h2 className="font-montserrat text-[clamp(1.5rem,2.6vw,2.6rem)] font-light text-white leading-[1.15] mb-6">
          {s.headline}
        </h2>
        {s.subhead && (
          <p className="font-montserrat text-[clamp(1rem,1.8vw,1.4rem)] text-white/70 leading-relaxed mb-6">
            {s.subhead}
          </p>
        )}
        <p className="text-white/55 text-sm leading-relaxed font-light mb-9">
          {s.body}
        </p>
        <a
          href={s.cta.href}
          className="inline-flex items-center gap-3 font-montserrat text-[10px] tracking-[0.18em] uppercase text-[#e6ce7e] border border-[#e6ce7e]/25 px-7 py-3.5 transition-colors duration-300 hover:bg-[#e6ce7e]/5 hover:border-[#e6ce7e]/50"
        >
          {s.cta.text}
          <span className="opacity-50 text-base leading-none">&rarr;</span>
        </a>
      </div>
    </div>
  )
}

// The final "bridge" slide's narrative half: the Product page hero content,
// rendered inside the slider's split aesthetic. "Enter the Platform" triggers
// the quiet conversion; "Explore the Architecture" is a normal route link.
function BridgeText({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="w-full h-full flex items-center justify-center px-12 lg:px-20 bg-[#0f1f2a]">
      <div className="w-full max-w-md">
        <p className="font-montserrat text-[10px] tracking-[0.22em] text-[#c4a35a] uppercase mb-6">
          THE PLATFORM
        </p>
        <h2 className="font-montserrat text-[clamp(1.5rem,2.6vw,2.6rem)] font-light text-white leading-[1.15] mb-6">
          Sovereign Infrastructure for Regulated AI.
        </h2>
        <p className="text-white/55 text-sm leading-relaxed font-light mb-9">
          Cryptographic evidence, immutable ledger, and court-ready artifacts. The narrative ends here. The platform begins.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/product"
            className="inline-flex items-center gap-3 font-montserrat text-[10px] tracking-[0.18em] uppercase text-[#f5f0e8]/70 border border-[#355663] px-7 py-3.5 transition-colors duration-300 hover:text-[#e6ce7e] hover:border-[#e6ce7e]/40"
          >
            Explore the Architecture
          </a>
          <button
            type="button"
            onClick={onEnter}
            className="inline-flex items-center gap-3 font-montserrat text-[10px] tracking-[0.18em] uppercase text-[#e6ce7e] border border-[#e6ce7e]/25 px-7 py-3.5 transition-colors duration-300 hover:bg-[#e6ce7e]/5 hover:border-[#e6ce7e]/50"
          >
            Enter the Platform
            <span className="opacity-50 text-base leading-none">&rarr;</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function PhotoPanel({ gradient, src }: { gradient: string; src: string }) {
  return (
    <div className="w-full h-full relative overflow-hidden" style={{ background: gradient }}>
      <img
        src={src}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
      />
    </div>
  )
}

function RoadmapPanel() {
  const cols = [
    {
      label: 'NOW', sub: 'Q3 2026', accent: '#e6ce7e', text: '#e6ce7e',
      items: [
        'VLT Foundation (1,095-day anchor)',
        'Evidentiary Export (court-ready)',
        'Community Substrate (multi-tenant)',
        'Vanguard Cohort (7 founding seats)',
      ],
    },
    {
      label: 'NEAR', sub: 'Q4 2026-Q1 2027', accent: '#f5f0e8', text: '#f5f0e8',
      items: [
        'Interceptor Core - US State AI laws (pre-order)',
        'Interceptor HIPAA (healthcare)',
        'Interceptor Legal (law firm sub-vaults)',
        'Interceptor Finance (SEC / FINRA)',
        'White-label partner program',
      ],
    },
    {
      label: 'HORIZON', sub: '2027+', accent: '#355663', text: '#c4a35a',
      items: [
        'Sovereign Vault (dedicated infra)',
        'Government vertical (FedRAMP path)',
        'International jurisdictions',
        'AI agent chain-of-custody',
        'Open evidentiary standard (OES)',
      ],
    },
  ]
  return (
    <div className="w-full h-full bg-[#0f1f2a] flex items-center justify-center px-10 py-12">
      <div className="grid grid-cols-3 gap-6 w-full max-w-2xl">
        {cols.map(c => (
          <div key={c.label} className="flex flex-col" style={{ borderTop: '2px solid ' + c.accent }}>
            <div className="pt-4 mb-5">
              <div className="font-montserrat text-xs font-light tracking-[0.22em] uppercase" style={{ color: c.text }}>{c.label}</div>
              <div className="font-montserrat text-[10px] text-white/30 mt-1">{c.sub}</div>
            </div>
            {c.items.map((item, i) => (
              <div key={i} className="flex items-start gap-2 mb-3">
                <div className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: c.accent, opacity: 0.7 }} />
                <span className="text-white/55 text-[11px] font-light leading-snug">{item}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function VerticalsPanel() {
  const rows = [
    { name: 'HEALTHCARE', reg: 'HIPAA / SB 24-205', risk: '$1.9M avg fine', eta: 'Q4 2026' },
    { name: 'LEGAL', reg: 'ABA Rules / TRAIGA', risk: 'Disbarment exposure', eta: 'Q4 2026' },
    { name: 'FINANCE', reg: 'SEC / FINRA / DORA', risk: '$2.4M avg fine', eta: 'Q1 2027' },
    { name: 'GOVERNMENT', reg: 'FedRAMP / EO 14110', risk: 'Contract loss', eta: '2027' },
    { name: 'ENTERPRISE', reg: 'Multi-state AI laws', risk: 'Discovery liability', eta: 'NOW' },
    { name: 'EDUCATION', reg: 'FERPA / State AI Acts', risk: 'Accreditation risk', eta: '2027' },
  ]
  return (
    <div className="w-full h-full bg-[#0f1f2a] flex items-center justify-center px-10 py-12">
      <div className="w-full max-w-xl">
        <div className="grid grid-cols-2 gap-3">
          {rows.map(r => (
            <div key={r.name} className="border border-[#355663] p-4 transition-colors duration-300 hover:border-[#e6ce7e]/30">
              <div className="font-montserrat text-[10px] font-light tracking-[0.2em] text-[#e6ce7e] mb-2">{r.name}</div>
              <div className="font-montserrat text-[10px] text-white/40 mb-1 leading-relaxed">{r.reg}</div>
              <div className="font-montserrat text-[10px] text-[#e6ce7e]/70 mb-3">{r.risk}</div>
              <span className="font-montserrat text-[9px] text-[#a0906a] border border-[#355663]/50 px-2 py-0.5">{r.eta}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CountdownPanel() {
  const stats = [
    { label: 'INTERCEPTOR', val: 'PRE-ORDER' },
    { label: 'VANGUARD SEATS', val: '7 MAX' },
    { label: 'FOUNDING PRICE', val: 'LOCKED' },
    { label: 'DEPLOYS', val: 'Q4 2026' },
  ]
  return (
    <div className="w-full h-full bg-[#0f1f2a] flex flex-col items-center justify-center px-10">
      <div className="w-full max-w-md">
        <div className="border-t border-b border-[#e6ce7e]/15 py-8 mb-10 overflow-hidden">
          <div
            className="font-montserrat font-thin leading-none tracking-[-0.04em] text-white/[0.06] select-none"
            style={{ fontSize: 'clamp(3.5rem,9vw,8rem)' }}
          >
            PRE
          </div>
          <div
            className="font-montserrat font-thin leading-none tracking-[-0.04em] text-[#e6ce7e] -mt-2 select-none"
            style={{ fontSize: 'clamp(3.5rem,9vw,8rem)' }}
          >
            ORDER
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          {stats.map(s => (
            <div key={s.label} className="border-l-2 border-[#355663] pl-4">
              <div className="font-montserrat text-[9px] text-white/25 tracking-[0.15em] uppercase mb-1">{s.label}</div>
              <div className="font-montserrat text-sm font-light text-white tracking-widest">{s.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function EUPanel() {
  // EU flag motif (12-star circle) + globe, Institutional Slate + Sovereign Gold.
  const stars = Array.from({ length: 12 })
  return (
    <div
      className="w-full h-full flex items-center justify-center relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 45%, #355663 0%, #0f1f2a 60%, #0f1f2a 100%)' }}
    >
      <svg viewBox="0 0 320 320" className="w-[70%] max-w-[360px]" aria-hidden="true">
        <defs>
          <radialGradient id="euGlobe" cx="42%" cy="38%" r="70%">
            <stop offset="0%" stopColor="#355663" />
            <stop offset="70%" stopColor="#0f1f2a" />
            <stop offset="100%" stopColor="#0f1f2a" />
          </radialGradient>
        </defs>
        {/* Globe */}
        <circle cx="160" cy="160" r="110" fill="url(#euGlobe)" stroke="#355663" strokeWidth="1" />
        {/* Longitude / latitude lines */}
        {[40, 80, 120, 160, 200, 240, 280].map((y) => (
          <ellipse key={'lat' + y} cx="160" cy="160" rx="110" ry={Math.max(6, 110 - Math.abs(160 - y))} fill="none" stroke="#355663" strokeOpacity="0.35" strokeWidth="0.6" transform={`translate(0 ${y - 160})`} />
        ))}
        {[30, 60, 90, 120].map((rx) => (
          <ellipse key={'lon' + rx} cx="160" cy="160" rx={rx} ry="110" fill="none" stroke="#355663" strokeOpacity="0.35" strokeWidth="0.6" />
        ))}
        {/* EU 12-star ring in Sovereign Gold */}
        {stars.map((_, i) => {
          const angle = (i / 12) * Math.PI * 2 - Math.PI / 2
          const cx = 160 + Math.cos(angle) * 78
          const cy = 160 + Math.sin(angle) * 78
          return (
            <text key={i} x={cx} y={cy + 5} textAnchor="middle" fontSize="18" fill="#e6ce7e">★</text>
          )
        })}
      </svg>
      {/* Overlays (vc018): EU AI ACT top-left Gold, Global Standard bottom-right Bronze, Fines center Bone */}
      <span className="absolute top-8 left-8 font-montserrat text-[11px] tracking-[0.24em] uppercase text-[#e6ce7e]">EU AI ACT</span>
      <span className="absolute bottom-8 right-8 font-montserrat text-[11px] tracking-[0.24em] uppercase text-[#c4a35a]">Global Standard</span>
      <span className="absolute left-1/2 -translate-x-1/2 bottom-16 font-montserrat text-[12px] tracking-[0.1em] text-[#f5f0e8]/80 whitespace-nowrap">Fines: €35M or 7% Revenue</span>
    </div>
  )
}

function RightPanel({ panel }: { panel: PanelType }) {
  switch (panel) {
    case 'eu-globe':   return <EUPanel />
    case 'photo-dawn':
      return <PhotoPanel
        gradient="radial-gradient(ellipse at 35% 65%, #355663 0%, #0f1f2a 45%, #0f1f2a 100%)"
        src="/assets/slides/slide-01-dawn.jpg"
      />
    case 'photo-portal':
      return <PhotoPanel
        gradient="radial-gradient(ellipse at 60% 40%, #355663 0%, #0f1f2a 50%, #0f1f2a 100%)"
        src="/assets/slides/slide-03-portal.jpg"
      />
    case 'photo-momentum':
      return <PhotoPanel
        gradient="linear-gradient(145deg, #355663 0%, #0f1f2a 55%, #0f1f2a 100%)"
        src="/assets/slides/slide-07-momentum.jpg"
      />
    case 'lattice':    return <LatticePanel />
    case 'roadmap':    return <RoadmapPanel />
    case 'verticals':  return <VerticalsPanel />
    case 'terminal':   return <TerminalPanel />
    case 'countdown':  return <CountdownPanel />
    case 'enforcement-timeline': return <EnforcementTimelinePanel />
    case 'wave-timeline': return <WaveTimeline />
    default:           return null
  }
}

// Fade timings for the quiet conversion (see RFT-145 technical notes).
const CHROME_FADE = 400 // slider chrome fade-out
const NAV_SLIDE = 300 // left nav slide-in
const CONTENT_RISE = 500 // product content scroll-up

export default function SplitSlider() {
  const N = SLIDES.length
  const BRIDGE = N // index of the final "bridge" slide
  const T = N + 1 // total slides including the bridge
  const [cur, setCur] = useState(0)
  const [anim, setAnim] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [exiting, setExiting] = useState(false)
  // Quiet conversion: `converting` mounts the static product surface; `entered`
  // drives the phase-in transforms on the next frame.
  const [converting, setConverting] = useState(false)
  const [entered, setEntered] = useState(false)
  // Local nav state for the converted surface's tiered rail (mirrors GlobalFrame).
  const [navCollapsed, setNavCollapsed] = useState(false)
  const [navOpenGroups, setNavOpenGroups] = useState<string[]>([])
  const lock = useRef(false)
  const router = useRouter()

  const toggleNavGroup = useCallback((label: string) => {
    setNavOpenGroups((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]))
  }, [])

  const goToProduct = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    if (exiting || converting) return
    setExiting(true)
    setTimeout(() => router.push('/product'), 420)
  }, [exiting, converting, router])

  // Freeze the slider, phase in the product surface, and update the URL to
  // /product without a reload. The original "/" history entry stays beneath the
  // pushed one so the back button returns to the slider at the final slide.
  const startConversion = useCallback(() => {
    if (converting) return
    setCur(BRIDGE)
    setConverting(true)
    // Raise the flag before pushState: Next's patched pushState flips the
    // pathname to /product, and GlobalFrame reads this during that re-render to
    // keep bypassing (so SplitSlider stays mounted mid-conversion).
    setSliderConverting(true)
    if (typeof window !== 'undefined') {
      window.history.pushState({ rtfctConverted: true }, '', '/product')
      window.scrollTo(0, 0)
    }
  }, [converting, BRIDGE])

  const goTo = useCallback((idx: number) => {
    if (lock.current || converting || idx === cur || idx < 0 || idx >= T) return
    lock.current = true
    setAnim(true)
    setCur(idx)
    setTimeout(() => { lock.current = false; setAnim(false) }, DURATION + 60)
  }, [cur, T, converting])

  // Forward past the final slide converts; it never loops back to slide 1.
  const advance = useCallback((dir: number) => {
    if (converting) return
    if (dir > 0 && cur === BRIDGE) { startConversion(); return }
    goTo(cur + dir)
  }, [converting, cur, BRIDGE, startConversion, goTo])

  useEffect(() => {
    if (!converting) return
    const id = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(id)
  }, [converting])

  // Clear the shared flag if the slider is torn down by a real navigation so a
  // later /product visit renders the normal framed page rather than bypassing.
  useEffect(() => () => setSliderConverting(false), [])

  useEffect(() => {
    const h = (e: WheelEvent) => {
      if (converting) return
      e.preventDefault()
      advance(e.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('wheel', h, { passive: false })
    return () => window.removeEventListener('wheel', h)
  }, [converting, advance])

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (converting) return
      if (['ArrowDown','ArrowRight'].includes(e.key)) advance(1)
      if (['ArrowUp','ArrowLeft'].includes(e.key)) advance(-1)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [converting, advance])

  // Back/forward across the pushed /product entry: reverse the conversion when
  // returning to "/", re-enter it when navigating forward to /product.
  useEffect(() => {
    const onPop = () => {
      if (typeof window === 'undefined') return
      if (window.location.pathname === '/product') {
        setSliderConverting(true)
        setCur(BRIDGE)
        setConverting(true)
        setEntered(true)
      } else {
        setSliderConverting(false)
        setConverting(false)
        setEntered(false)
        setCur(BRIDGE)
        window.scrollTo(0, 0)
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [BRIDGE])

  const ty0 = useRef(0)

  const leftY = -cur * 100
  const rightY = -(T - 1 - cur) * 100

  const tx = (y: number) => ({
    transform: 'translateY(' + y + 'vh)',
    transition: anim ? 'transform ' + DURATION + 'ms ' + EASE : 'none',
    willChange: 'transform' as const,
  })

  // Per-slide halves, including the bridge slide (narrative left, VLT lattice right).
  const column = [
    ...SLIDES.map((s) => ({
      key: String(s.id),
      left: s.id % 2 === 0 ? <TextContent s={s} /> : <RightPanel panel={s.panel} />,
      right: s.id % 2 === 0 ? <RightPanel panel={s.panel} /> : <TextContent s={s} />,
    })),
    {
      key: 'bridge',
      left: <BridgeText onEnter={startConversion} />,
      right: <LatticePanel />,
    },
  ]

  return (
    <div
      className={`relative w-full bg-[#0f1f2a] ${converting ? 'min-h-screen' : 'h-screen overflow-hidden'}`}
      style={{
        opacity: exiting ? 0 : 1,
        transition: `opacity 380ms ${EASE}`,
      }}
      onTouchStart={e => { if (!converting) ty0.current = e.touches[0].clientY }}
      onTouchEnd={e => {
        if (converting) return
        const d = ty0.current - e.changedTouches[0].clientY
        if (Math.abs(d) > 50) advance(d > 0 ? 1 : -1)
      }}
    >
      {/* HERO — the slider itself; freezes as the product hero on conversion */}
      <div className="relative w-full h-screen overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-[50vw] overflow-hidden">
          <div style={tx(leftY)}>
            {column.map((c) => (
              <div key={c.key} className="w-full h-screen">
                {c.left}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-y-0 left-1/2 w-px bg-[#355663]/20 z-10 pointer-events-none" />

        <div className="absolute inset-y-0 right-0 w-[50vw] overflow-hidden">
          <div style={tx(rightY)}>
            {[...column].reverse().map((c) => (
              <div key={c.key} className="w-full h-screen">
                {c.right}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation cluster — fades out during conversion */}
        <div
          className="absolute z-40 flex flex-col items-center gap-4"
          style={{
            right: '32px',
            top: '50%',
            transform: 'translateY(-50%)',
            opacity: converting ? 0 : 1,
            pointerEvents: converting ? 'none' : 'auto',
            transition: `opacity ${CHROME_FADE}ms ${EASE}`,
          }}
          aria-hidden={converting}
        >
          <div
            className="flex flex-col items-center gap-3 py-4 px-2.5 rounded-full"
            style={{ background: 'rgba(15,31,42,0.55)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(230,206,126,0.12)' }}
            aria-label="Slide navigation"
          >
            {column.map((c, i) => {
              const isBridge = i === BRIDGE
              const isActive = i === cur
              const label = isBridge ? 'THE PLATFORM' : SLIDES[i].label
              return (
                <button
                  key={c.key}
                  onClick={() => goTo(i)}
                  aria-label={(isBridge ? 'Go to final slide ' : 'Go to slide ') + (i + 1) + ': ' + label}
                  className="group relative flex items-center justify-center"
                >
                  <span
                    className="block transition-all duration-300 group-hover:bg-[#e6ce7e]"
                    style={{
                      width: isBridge ? '6px' : (isActive ? '7px' : '5px'),
                      height: isBridge ? '6px' : (isActive ? '7px' : '5px'),
                      // Bridge dot is a distinct diamond; narrative dots are circles.
                      borderRadius: isBridge ? '1px' : '9999px',
                      transform: isBridge ? 'rotate(45deg)' : 'none',
                      backgroundColor: isActive ? '#e6ce7e' : 'rgba(245,240,232,0.3)',
                      border: isBridge ? '1px solid rgba(230,206,126,0.7)' : 'none',
                      boxShadow: isActive ? '0 0 8px rgba(230,206,126,0.5)' : 'none',
                    }}
                  />
                </button>
              )
            })}
          </div>
          <a
            href="/product"
            onClick={goToProduct}
            className="font-montserrat text-[10px] tracking-[0.18em] uppercase px-3 py-2 rounded-full transition-colors duration-200 text-[#f5f0e8]/70 hover:text-[#e6ce7e]"
            style={{ background: 'rgba(15,31,42,0.55)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(230,206,126,0.12)', writingMode: 'vertical-rl' }}
            aria-label="Go to product page"
          >
            PRODUCT &raquo;
          </a>
          <button
            onClick={() => setMenuOpen(true)}
            className="font-montserrat text-[10px] tracking-[0.18em] uppercase px-3 py-2 rounded-full transition-colors duration-200 text-[#f5f0e8]/70 hover:text-[#e6ce7e]"
            style={{ background: 'rgba(15,31,42,0.55)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(230,206,126,0.12)', writingMode: 'vertical-rl' }}
            aria-label="Open navigation menu"
          >
            LOGIN
          </button>
        </div>

        {/* Slide counter — fades out during conversion */}
        <div
          className="absolute bottom-[124px] right-6 z-40 font-montserrat text-[10px] tracking-[0.1em] text-[#f5f0e8]/30 select-none"
          style={{ opacity: converting ? 0 : 1, transition: `opacity ${CHROME_FADE}ms ${EASE}` }}
          aria-label={`Slide ${cur + 1} of ${T}`}
          aria-live="polite"
        >
          <span className="text-[#e6ce7e]">{String(cur+1).padStart(2,'0')}</span>
          <span className="mx-2 opacity-50">/</span>
          <span>{String(T).padStart(2,'0')}</span>
        </div>
      </div>

      {/* Universal frame — pinned, matches the static product page chrome */}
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
          style={{ filter: 'drop-shadow(0 0 14px rgba(53,86,99,0.35))' }}
        />
      </div>

      {/* QUIET CONVERSION — static page elements phase in over the frozen hero */}
      {converting && (
        <>
          <SovereignNav
            activePath="/product"
            collapsed={navCollapsed}
            openGroups={navOpenGroups}
            onToggleCollapse={() => setNavCollapsed((c) => !c)}
            onToggleGroup={toggleNavGroup}
            style={{
              transform: entered ? 'translateX(0)' : 'translateX(-100%)',
              transition: `transform ${NAV_SLIDE}ms ${EASE}`,
            }}
          />
          <AccessRail
            style={{
              opacity: entered ? 1 : 0,
              transform: entered ? 'translateX(0)' : 'translateX(100%)',
              transition: `opacity ${NAV_SLIDE}ms ${EASE}, transform ${NAV_SLIDE}ms ${EASE}`,
            }}
          />
          <div
            className={`relative z-20 bg-[#0f1f2a] text-white font-['Montserrat',sans-serif] pb-[140px] lg:pr-[72px] transition-[padding] duration-300 ${navCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[280px]'}`}
            style={{
              opacity: entered ? 1 : 0,
              transform: entered ? 'translateY(0)' : 'translateY(48px)',
              transition: `opacity ${CONTENT_RISE}ms ${EASE}, transform ${CONTENT_RISE}ms ${EASE}`,
            }}
          >
            <ProductSections />
          </div>
        </>
      )}

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: 'rgba(15,31,42,0.94)', backdropFilter: 'blur(6px)' }}
          onClick={() => setMenuOpen(false)}
        >
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-8 right-8 font-montserrat text-[11px] tracking-[0.18em] uppercase text-[#f5f0e8]/60 hover:text-[#e6ce7e]"
            aria-label="Close menu"
          >
            CLOSE ×
          </button>
          <nav className="flex flex-col items-center gap-7" onClick={(e) => e.stopPropagation()}>
            {[
              { label: 'LOGIN', href: '/login' },
              { label: 'DEMO', href: '/demo' },
              { label: 'APPLY', href: '/vanguard' },
              { label: 'CONTACT', href: '/contact' },
              { label: 'VERTICALS', href: '/verticals' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-montserrat text-[clamp(1.8rem,4vw,3rem)] tracking-[0.06em] text-[#f5f0e8]/80 hover:text-[#e6ce7e] transition-colors duration-200"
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