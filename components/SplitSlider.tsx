"use client"
import { useCallback, useEffect, useRef, useState } from 'react'
import WaveTimeline from './WaveTimeline';
import LatticePanel from './LatticePanel';
import TerminalPanel from './TerminalPanel';
import EnforcementTimelinePanel from './EnforcementTimelinePanel';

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
    headline: 'The Era of Aspirational Governance Is Over.',
    body: 'Colorado SB 24-205. Texas TRAIGA. California CCPA ADM. EU AI Act Article 50 transparency begins August 2, 2026. The window for experimental, unregulated enterprise AI has closed.',
    cta: { text: 'Understand the Risk', href: '/product' },
    panel: 'photo-dawn',
  },
  {
    id: 1,
    label: 'THE COMPLIANCE STORM',
    headline: 'This Is Not a Single Deadline.',
    subhead: 'It Is Fourteen. And Counting.',
    body: "Colorado's SB 24-205 is already in effect. Texas and California are next. And the EU AI Act applies to any AI system used in the EU, with fines up to €35M or 7% of revenue. Wave 1 arrives August 2, 2026. Wave 4 carries full EU enforcement through 2028.",
    cta: { text: 'Map Your Exposure', href: '/product' },
    panel: 'enforcement-timeline',
  },
  {
    id: 2,
    label: 'THE ARCHITECTURE',
    headline: 'Infrastructure-Level Sovereignty. Not Software-Level Compliance.',
    body: 'Cryptographic signing at the edge. Zero-trust evidentiary chain. R2-backed immutable storage with EU data residency options. Active policy enforcement at inference time. This is not a SaaS add-on.',
    cta: { text: 'Read the Architecture', href: '/architecture' },
    panel: 'terminal',
  },
  {
    id: 3,
    label: 'THE VLT',
    headline: 'The 1,095-Day Anchor. Every Interaction. Cryptographically Sealed.',
    body: 'The Verified Ledger Technology creates an immutable, court-ready record of every AI decision and response. Not a dashboard. Not a policy document. Structural architecture. 1,095-day anchor - exceeding the EU AI Act maximum logging requirement for Annex I high-risk systems.',
    cta: { text: 'See the Architecture', href: '/architecture#vlt' },
    panel: 'lattice',
  },
  {
    id: 4,
    label: 'THE VERTICALS',
    headline: 'Built for Industries Where Failure Has Consequences.',
    body: 'Healthcare. Legal. Finance. Government. Each vertical carries specific evidentiary and compliance requirements. RTFCT meets them structurally, not aspirationally.',
    cta: { text: 'Find Your Vertical', href: '/verticals' },
    panel: 'verticals',
  },
  {
    id: 5,
    label: 'THE GLOBAL STANDARD',
    headline: "The EU AI Act Isn't Just European. It's Everywhere.",
    body: 'The EU AI Act is the global benchmark for AI compliance. It applies to any AI system used in the EU - regardless of where your company is based. With fines up to €35M or 7% of global revenue, non-compliance isn’t an option. RTFCT’s Sovereign Vault + Interceptor EU delivers risk-tier classification (Annex I-III), conformity assessments (automated + audit-ready), GDPR AI provisions (data residency, consent management), and 1,095-day retention exceeding EU requirements.',
    cta: { text: 'See EU AI Act Coverage', href: '/eu-coverage' },
    panel: 'eu-globe',
  },
  {
    id: 6,
    label: 'THE VANGUARD',
    headline: 'Founding Status. Locked Pricing. Direct Influence.',
    body: "The Vanguard Cohort is an application-only consortium of seven General Counsels and CISOs who actively shape the Interceptor roadmap. Their front-line intelligence on enterprise AI breach attempts becomes the signal that keeps the infrastructure ahead of the regulatory curve. Members do not wait for the roadmap. They build it.",
    cta: { text: 'Apply for Vanguard', href: '/vanguard' },
    panel: 'photo-momentum',
  },
  {
    id: 7,
    label: 'THE INTERCEPTOR',
    headline: 'Real-Time Enforcement. US and EU. July 2026.',
    body: 'Interceptor Core covers all applicable US state AI laws. Interceptor EU covers the EU AI Act’s high-risk provisions. Active blocking. Policy compliance checked at inference time. Cryptographic artifacts generated automatically. Not after the fact.',
    cta: { text: 'Join the Waitlist', href: '/interceptor' },
    panel: 'countdown',
  },
]

type PanelType = Slide['panel']

// Wordmark: ultra-thin Montserrat (100/200), uniform hairline treatment.
const WORDMARK_RAMP: { ch: string; weight: number }[] = [
  { ch: 'R', weight: 100 },
  { ch: 'T', weight: 100 },
  { ch: 'F', weight: 200 },
  { ch: 'C', weight: 200 },
  { ch: 'T', weight: 200 },
]

function Wordmark({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <span
      className={'font-montserrat leading-none select-none ' + (className ?? '')}
      style={{ letterSpacing: '0.04em', color: '#f5f0e8', ...style }}
      aria-label="RTFCT"
    >
      {WORDMARK_RAMP.map((l, i) => (
        <span key={i} style={{ fontWeight: l.weight }}>{l.ch}</span>
      ))}
    </span>
  )
}

function TextContent({ s }: { s: Slide }) {
  return (
    <div className="w-full h-full flex items-center justify-center px-12 lg:px-20 bg-[#0f1f2a]">
      <div className="w-full max-w-md">
        <p className="font-montserrat text-[10px] tracking-[0.22em] text-[#355663] uppercase mb-6">
          {s.label}
        </p>
        <h2 className="font-sans text-[clamp(1.5rem,2.6vw,2.6rem)] font-light text-white leading-[1.15] mb-6">
          {s.headline}
        </h2>
        {s.subhead && (
          <p className="font-sans text-[clamp(1rem,1.8vw,1.4rem)] text-white/70 leading-relaxed mb-6">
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
      label: 'NOW', sub: 'Q3 2026', accent: '#e6ce7e',
      items: [
        'VLT Foundation (1,095-day anchor)',
        'Interceptor Core - US State AI laws',
        'Evidentiary Export (court-ready)',
        'Community Substrate (multi-tenant)',
        'Vanguard Cohort (7 founding seats)',
      ],
    },
    {
      label: 'NEAR', sub: 'Q4 2026-Q1 2027', accent: '#f5f0e8',
      items: [
        'Interceptor HIPAA (healthcare)',
        'Interceptor Legal (law firm sub-vaults)',
        'Interceptor Finance (SEC / FINRA)',
        'White-label partner program',
      ],
    },
    {
      label: 'HORIZON', sub: '2027+', accent: '#355663',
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
              <div className="font-sans text-xs font-light tracking-[0.22em] uppercase" style={{ color: c.accent }}>{c.label}</div>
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
    { name: 'HEALTHCARE', reg: 'HIPAA / SB 26-189', risk: '$1.9M avg fine', eta: 'Q4 2026' },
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
              <div className="font-sans text-[10px] font-light tracking-[0.2em] text-[#e6ce7e] mb-2">{r.name}</div>
              <div className="font-montserrat text-[10px] text-white/40 mb-1 leading-relaxed">{r.reg}</div>
              <div className="font-montserrat text-[10px] text-[#e6ce7e]/70 mb-3">{r.risk}</div>
              <span className="font-montserrat text-[9px] text-[#355663] border border-[#355663]/50 px-2 py-0.5">{r.eta}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CountdownPanel() {
  const stats = [
    { label: 'INTERCEPTOR LAUNCH', val: 'JULY 2026' },
    { label: 'VANGUARD SEATS', val: '7 MAX' },
    { label: 'FOUNDING PRICE', val: 'LOCKED' },
    { label: 'STATUS', val: 'OPEN' },
  ]
  return (
    <div className="w-full h-full bg-[#0f1f2a] flex flex-col items-center justify-center px-10">
      <div className="w-full max-w-md">
        <div className="border-t border-b border-[#e6ce7e]/15 py-8 mb-10 overflow-hidden">
          <div
            className="font-sans font-thin leading-none tracking-[-0.04em] text-white/[0.06] select-none"
            style={{ fontSize: 'clamp(3.5rem,9vw,8rem)' }}
          >
            JULY
          </div>
          <div
            className="font-sans font-thin leading-none tracking-[-0.04em] text-[#e6ce7e] -mt-2 select-none"
            style={{ fontSize: 'clamp(3.5rem,9vw,8rem)' }}
          >
            2026
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          {stats.map(s => (
            <div key={s.label} className="border-l-2 border-[#355663] pl-4">
              <div className="font-montserrat text-[9px] text-white/25 tracking-[0.15em] uppercase mb-1">{s.label}</div>
              <div className="font-sans text-sm font-light text-white tracking-widest">{s.val}</div>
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
      {/* Overlays (vc018): EU AI ACT top-left Gold, Global Standard bottom-right Slate, Fines center Bone */}
      <span className="absolute top-8 left-8 font-montserrat text-[11px] tracking-[0.24em] uppercase text-[#e6ce7e]">EU AI ACT</span>
      <span className="absolute bottom-8 right-8 font-montserrat text-[11px] tracking-[0.24em] uppercase text-[#355663]">Global Standard</span>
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

// Interior navigation labels for the 5 interior pages
type InteriorPage = 'product' | 'architecture' | 'pricing' | 'verticals' | 'roadmap'

const INTERIOR_NAV: { key: InteriorPage; label: string }[] = [
  { key: 'product', label: 'PRODUCT' },
  { key: 'architecture', label: 'ARCHITECTURE' },
  { key: 'pricing', label: 'PRICING' },
  { key: 'verticals', label: 'VERTICALS' },
  { key: 'roadmap', label: 'ROADMAP' },
]

export default function SplitSlider() {
  const N = SLIDES.length
  const [cur, setCur] = useState(0)
  const [anim, setAnim] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lock = useRef(false)

  const goTo = useCallback((idx: number) => {
    if (lock.current || idx === cur || idx < 0 || idx >= N) return
    lock.current = true
    setAnim(true)
    setCur(idx)
    setTimeout(() => { lock.current = false; setAnim(false) }, DURATION + 60)
  }, [cur, N])

  useEffect(() => {
    const h = (e: WheelEvent) => { e.preventDefault(); e.deltaY > 0 ? goTo(cur+1) : goTo(cur-1) }
    window.addEventListener('wheel', h, { passive: false })
    return () => window.removeEventListener('wheel', h)
  }, [cur, goTo])

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (['ArrowDown','ArrowRight'].includes(e.key)) goTo(cur+1)
      if (['ArrowUp','ArrowLeft'].includes(e.key)) goTo(cur-1)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [cur, goTo])

  const ty0 = useRef(0)

  const leftY = -cur * 100
  const rightY = -(N - 1 - cur) * 100

  const tx = (y: number) => ({
    transform: 'translateY(' + y + 'vh)',
    transition: anim ? 'transform ' + DURATION + 'ms ' + EASE : 'none',
    willChange: 'transform' as const,
  })

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-[#0f1f2a]"
      onTouchStart={e => { ty0.current = e.touches[0].clientY }}
      onTouchEnd={e => {
        const d = ty0.current - e.changedTouches[0].clientY
        if (Math.abs(d) > 50) d > 0 ? goTo(cur+1) : goTo(cur-1)
      }}
    >
      <div className="absolute inset-y-0 left-0 w-[50vw] overflow-hidden">
        <div style={tx(leftY)}>
          {SLIDES.map((s) => (
            <div key={s.id} className="w-full h-screen">
              {s.id % 2 === 0 ? <TextContent s={s} /> : <RightPanel panel={s.panel} />}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-y-0 left-1/2 w-px bg-[#355663]/20 z-10 pointer-events-none" />

      <div className="absolute inset-y-0 right-0 w-[50vw] overflow-hidden">
        <div style={tx(rightY)}>
          {[...SLIDES].reverse().map((s) => (
            <div key={s.id} className="w-full h-screen">
              {s.id % 2 === 0 ? <RightPanel panel={s.panel} /> : <TextContent s={s} />}
            </div>
          ))}
        </div>
      </div>

      {/* RFT-128 1C: Frame — top bar 96px, bottom bar 48px, NO side rails. */}
      <div
        className="absolute top-0 left-0 right-0 h-[96px] z-30 flex items-start pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(15,31,42,0.85) 0%, rgba(15,31,42,0) 100%)' }}
      >
        <a href="/" className="pointer-events-auto pl-6" style={{ marginTop: 0 }} aria-label="RTFCT home">
          <Wordmark style={{ fontSize: '54px', filter: 'drop-shadow(0 0 12px rgba(230,206,126,0.2))' }} />
        </a>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 h-[48px] z-30 flex items-end pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(15,31,42,0.85) 0%, rgba(15,31,42,0) 100%)' }}
      >
        <span
          className="pl-6 font-montserrat leading-none select-none"
          style={{ fontSize: '40px', fontWeight: 200, letterSpacing: '0.12em', color: '#f5f0e8', filter: 'drop-shadow(0 0 12px rgba(53,86,99,0.4))' }}
        >
          CIVITAS
        </span>
      </div>

      {/* RFT-128 1D: Navigation cluster — dots + BYPASS (product) + LOGIN, right 32px, vertical center. */}
      <div className="absolute z-40 flex flex-col items-center gap-4" style={{ right: '32px', top: '50%', transform: 'translateY(-50%)' }}>
        <div
          className="flex flex-col items-center gap-3 py-4 px-2.5 rounded-full"
          style={{ background: 'rgba(15,31,42,0.55)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(230,206,126,0.12)' }}
          aria-label="Slide navigation"
        >
          {SLIDES.map((s, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={'Go to slide ' + (i + 1) + ': ' + s.label}
              className="group relative flex items-center justify-center"
            >
              <span
                className="block rounded-full transition-all duration-300 group-hover:bg-[#e6ce7e]"
                style={{
                  width: i === cur ? '7px' : '5px',
                  height: i === cur ? '7px' : '5px',
                  backgroundColor: i === cur ? '#e6ce7e' : 'rgba(245,240,232,0.3)',
                  boxShadow: i === cur ? '0 0 8px rgba(230,206,126,0.5)' : 'none',
                }}
              />
            </button>
          ))}
        </div>
        <a
          href="/product"
          className="font-montserrat text-[10px] tracking-[0.18em] uppercase px-3 py-2 rounded-full transition-colors duration-200 text-[#f5f0e8]/70 hover:text-[#e6ce7e]"
          style={{ background: 'rgba(15,31,42,0.55)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(230,206,126,0.12)', writingMode: 'vertical-rl' }}
          aria-label="Bypass to product page"
        >
          BYPASS &raquo;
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

      {/* Bypass overlay */}
      {menuOpen && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center"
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

      <div className="absolute bottom-3 right-6 z-40 font-montserrat text-[10px] tracking-[0.1em] text-[#f5f0e8]/30 select-none">
        <span className="text-[#e6ce7e]">{String(cur+1).padStart(2,'0')}</span>
        <span className="mx-2 opacity-50">/</span>
        <span>{String(N).padStart(2,'0')}</span>
      </div>
    </div>
  )
}