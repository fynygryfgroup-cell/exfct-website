"use client"
import { useCallback, useEffect, useRef, useState } from 'react'
import WaveTimeline from './WaveTimeline';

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
    label: 'THE COMPLIANCE STORM',
    headline: 'This Is Not a Single Deadline.',
    subhead: 'It Is a Multi-Wave Storm.',
    body: 'Wave 1 arrives August 2, 2026. Wave 4 carries full EU enforcement through 2028. The organizations that survive this are already building the forensic record that proves good-faith compliance - before enforcement begins.',
    cta: { text: 'Map Your Exposure', href: '/product' },
    panel: 'wave-timeline',
  },
  {
    id: 1,
    label: 'THE PARADIGM',
    headline: 'The Era of Aspirational Governance Is Over.',
    body: 'Colorado SB 26-189. Texas TRAIGA. California CCPA ADM. EU AI Act Article 50 transparency begins August 2, 2026. The window for experimental, unregulated enterprise AI has closed.',
    cta: { text: 'Understand the Risk', href: '/product' },
    panel: 'photo-dawn',
  },
  {
    id: 2,
    label: 'THE VLT',
    headline: 'The 1,095-Day Anchor. Every Interaction. Cryptographically Sealed.',
    body: 'The Verified Ledger Technology creates an immutable, court-ready record of every AI decision and response. Not a dashboard. Not a policy document. Structural architecture. 1,095-day anchor - matching the EU AI Act maximum logging requirement for Annex I high-risk systems, exceeding the Annex III floor by 12 months.',
    cta: { text: 'See the Architecture', href: '/product#vlt' },
    panel: 'lattice',
  },
  {
    id: 3,
    label: 'INTERNAL DOGFOODING',
    headline: 'We Build With It. We Run On It.',
    body: 'RTFCT governs its own AI systems in production. Every agent interaction inside our substrate is logged, cryptographically verified, and court-ready. This is not a demo environment.',
    cta: { text: 'See the Portal', href: '/product#portal' },
    panel: 'photo-portal',
  },
  {
    id: 4,
    label: 'THE ROADMAP',
    headline: 'Three Horizons. One Sovereign Architecture.',
    body: 'From VLT foundation to jurisdictional expansion. Every release milestone is mapped to regulatory enforcement dates - not internal velocity targets.',
    cta: { text: 'View Full Roadmap', href: '/roadmap' },
    panel: 'roadmap',
  },
  {
    id: 5,
    label: 'THE VERTICALS',
    headline: 'Built for Industries Where Failure Has Consequences.',
    body: 'Healthcare. Legal. Finance. Government. Each vertical carries specific evidentiary and compliance requirements. RTFCT meets them structurally, not aspirationally.',
    cta: { text: 'Find Your Vertical', href: '/product#verticals' },
    panel: 'verticals',
  },
  {
    id: 6,
    label: 'THE ARCHITECTURE',
    headline: 'Infrastructure-Level Sovereignty. Not Software-Level Compliance.',
    body: 'Cryptographic signing at the edge. Zero-trust evidentiary chain. R2-backed immutable storage with EU data residency options. Active policy enforcement at inference time. This is not a SaaS add-on.',
    cta: { text: 'Read the Architecture', href: '/product#architecture' },
    panel: 'terminal',
  },
  {
    id: 7,
    label: 'THE VANGUARD',
    headline: 'Founding Status. Locked Pricing. Direct Influence.',
    body: 'The Vanguard Cohort is an application-only consortium of seven General Counsels and CISOs who actively shape the Interceptor roadmap. Their front-line intelligence on enterprise AI breach attempts becomes the signal that keeps the infrastructure ahead of the regulatory curve. Members don't wait for the roadmap. They build it.',
    cta: { text: 'Apply for Vanguard', href: '/vanguard' },
    panel: 'photo-momentum',
  },
  {
    id: 8,
    label: 'THE INTERCEPTOR',
    headline: 'Real-Time Enforcement Launches July 2026.',
    body: 'The Interceptor is the first commercial AI enforcement gateway. Active blocking. Policy compliance checked at inference time. Cryptographic artifacts generated automatically. Not after the fact. Interceptor Core covers US ADMT. Interceptor EU covers EU high-risk enforcement.',
    cta: { text: 'Join the Waitlist', href: '/interceptor' },
    panel: 'countdown',
  },
]

type PanelType = Slide['panel']

function TextContent({ s }: { s: Slide }) {
  return (
    <div className="w-full h-full flex items-center justify-center px-12 lg:px-20 bg-[#090909]">
      <div className="w-full max-w-md">
        <p className="font-mono text-[10px] tracking-[0.22em] text-[#355663] uppercase mb-6">
          {s.label}
        </p>
        <h2 className="font-['Montserrat',sans-serif] text-[clamp(1.5rem,2.6vw,2.6rem)] font-bold text-white leading-[1.15] mb-6">
          {s.headline}
        </h2>
        {s.subhead && (
          <p className="font-['Montserrat',sans-serif] text-[clamp(1rem,1.8vw,1.4rem)] text-white/70 leading-relaxed mb-6">
            {s.subhead}
          </p>
        )}
        <p className="text-white/55 text-sm leading-relaxed font-light mb-9">
          {s.body}
        </p>
        <a
          href={s.cta.href}
          className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] uppercase text-[#e6ce7e] border border-[#e6ce7e]/25 px-7 py-3.5 transition-colors duration-300 hover:bg-[#e6ce7e]/5 hover:border-[#e6ce7e]/50"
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

function LatticePanel() {
  const nodes: [number, number][] = [
    [120,140],[240,90],[370,190],[510,140],[660,95],[720,240],
    [160,295],[310,340],[460,295],[615,340],[760,295],
    [110,445],[265,490],[415,445],[560,490],[710,445],
    [215,545],[415,575],[615,545],
  ]
  const edges: [[number,number],[number,number]][] = [
    [[120,140],[240,90]],[[240,90],[370,190]],[[370,190],[510,140]],
    [[510,140],[660,95]],[[660,95],[720,240]],[[720,240],[615,340]],
    [[120,140],[160,295]],[[240,90],[160,295]],[[370,190],[310,340]],
    [[510,140],[460,295]],[[660,95],[615,340]],[[720,240],[760,295]],
    [[160,295],[310,340]],[[310,340],[460,295]],[[460,295],[615,340]],
    [[160,295],[110,445]],[[310,340],[265,490]],[[460,295],[415,445]],
    [[615,340],[560,490]],[[760,295],[710,445]],
    [[110,445],[265,490]],[[265,490],[415,445]],[[415,445],[560,490]],
    [[560,490],[710,445]],[[265,490],[215,545]],[[415,445],[415,575]],
    [[560,490],[615,545]],
  ]
  return (
    <div className="w-full h-full bg-[#040d10] flex items-center justify-center overflow-hidden">
      <svg viewBox="0 0 880 640" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        {[...Array(13)].map((_,i) => (
          <line key={`h${i}`} x1="0" y1={i*54} x2="880" y2={i*54} stroke="#1a3a47" strokeWidth="0.5"/>
        ))}
        {[...Array(17)].map((_,i) => (
          <line key={`v${i}`} x1={i*54} y1="0" x2={i*54} y2="640" stroke="#1a3a47" strokeWidth="0.5"/>
        ))}
        {edges.map(([[x1,y1],[x2,y2]],i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e6ce7e" strokeWidth="0.6" strokeOpacity="0.2"/>
        ))}
        <polyline points="120,140 370,190 460,295 415,445 415,575"
          fill="none" stroke="#e6ce7e" strokeWidth="1.5" strokeOpacity="0.55"/>
        {nodes.map(([x,y],i) => (
          <g key={i} filter="url(#glow)">
            <circle cx={x} cy={y} r="10" fill="none" stroke="#e6ce7e" strokeWidth="0.4" strokeOpacity="0.25"/>
            <circle cx={x} cy={y} r="3" fill="#e6ce7e" fillOpacity="0.85"/>
          </g>
        ))}
        <text x="430" y="210" fontFamily="monospace" fontSize="10" fill="#e6ce7e" fillOpacity="0.45">SHA3-256: a8f2c1d4...</text>
        <text x="385" y="318" fontFamily="monospace" fontSize="10" fill="#e6ce7e" fillOpacity="0.45">VERIFIED: 14,847</text>
        <text x="340" y="468" fontFamily="monospace" fontSize="10" fill="#e6ce7e" fillOpacity="0.35">ANCHOR: 1095d</text>
      </svg>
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
      label: 'NEAR', sub: 'Q4 2026-Q1 2027', accent: '#7aaec0',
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
    <div className="w-full h-full bg-[#090909] flex items-center justify-center px-10 py-12">
      <div className="grid grid-cols-3 gap-6 w-full max-w-2xl">
        {cols.map(c => (
          <div key={c.label} className="flex flex-col" style={{ borderTop: `2px solid ${c.accent}` }}>
            <div className="pt-4 mb-5">
              <div className="font-['Montserrat',sans-serif] text-xs font-bold tracking-[0.22em] uppercase" style={{ color: c.accent }}>{c.label}</div>
              <div className="font-mono text-[10px] text-white/30 mt-1">{c.sub}</div>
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
    <div className="w-full h-full bg-[#090909] flex items-center justify-center px-10 py-12">
      <div className="w-full max-w-xl">
        <div className="grid grid-cols-2 gap-3">
          {rows.map(r => (
            <div key={r.name} className="border border-[#1a3a47] p-4 transition-colors duration-300 hover:border-[#e6ce7e]/30">
              <div className="font-['Montserrat',sans-serif] text-[10px] font-bold tracking-[0.2em] text-[#e6ce7e] mb-2">{r.name}</div>
              <div className="font-mono text-[10px] text-white/40 mb-1 leading-relaxed">{r.reg}</div>
              <div className="font-mono text-[10px] text-red-400/60 mb-3">{r.risk}</div>
              <span className="font-mono text-[9px] text-[#355663] border border-[#355663]/50 px-2 py-0.5">{r.eta}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TerminalPanel() {
  type LT = 'cmt'|'cmd'|'ok'|'warn'|'dim'|'blank'
  const lines: { t: LT; s: string }[] = [
    { t:'cmt', s:'# RTFCT INTERCEPTOR ENGINE v1.0.0' },
    { t:'cmt', s:'# Real-time AI enforcement gateway' },
    { t:'blank', s:'' },
    { t:'cmd', s:'$ rtfct intercept --mode=active --policy=core-us' },
    { t:'ok', s:'  \u2713  Policy loaded: US_STATE_AI_HORIZONTAL_v2.1' },
    { t:'ok', s:'  \u2713  Interceptor bound: 0.0.0.0:9443' },
    { t:'ok', s:'  \u2713  VLT anchor: 1095-day / SHA3-256' },
    { t:'blank', s:'' },
    { t:'dim', s:'[14:23:07] INTERCEPT \u2192 gpt-4o         \u2192 ALLOWED' },
    { t:'dim', s:'           hash: a8f2c1d4e9b37f\u2026' },
    { t:'blank', s:'' },
    { t:'warn', s:'[14:23:09] INTERCEPT \u2192 claude-3-opus  \u2192 BLOCKED' },
    { t:'warn', s:'           rule: TRAIGA \u00a77.2 \u2014 disclosure required' },
    { t:'warn', s:'           artifact: EVD-20260624-001 \u2192 vault' },
    { t:'blank', s:'' },
    { t:'dim', s:'[14:23:12] INTERCEPT \u2192 mistral-large  \u2192 ALLOWED' },
    { t:'dim', s:'           hash: f3a1b8c2d5e742\u2026' },
    { t:'blank', s:'' },
    { t:'ok', s:'  \u2713  14,847 interactions logged today' },
  ]
  const cls: Record<LT,string> = {
    cmt: 'text-[#355663]',
    cmd: 'text-[#e6ce7e]',
    ok: 'text-emerald-400/70',
    warn: 'text-amber-400/80',
    dim: 'text-white/50',
    blank:'',
  }
  return (
    <div className="w-full h-full bg-[#090909] flex items-center justify-center px-10 py-12">
      <div className="w-full max-w-xl border border-[#1a3a47]">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a3a47] bg-[#0a1a20]/60">
          <div className="w-3 h-3 rounded-full bg-red-500/50"/>
          <div className="w-3 h-3 rounded-full bg-amber-500/50"/>
          <div className="w-3 h-3 rounded-full bg-emerald-500/50"/>
          <span className="ml-3 font-mono text-[10px] text-white/25">rtfct-interceptor — bash</span>
        </div>
        <div className="p-5 font-mono text-[11px] leading-[1.65]">
          {lines.map((l, i) => (
            <div key={i} className={cls[l.t]}>{l.s || '\u00a0'}</div>
          ))}
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[#e6ce7e]">$\u00a0</span>
            <span className="inline-block w-2 h-[14px] bg-[#e6ce7e]/80 animate-pulse"/>
          </div>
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
    <div className="w-full h-full bg-[#090909] flex flex-col items-center justify-center px-10">
      <div className="w-full max-w-md">
        <div className="border-t border-b border-[#e6ce7e]/15 py-8 mb-10 overflow-hidden">
          <div
            className="font-['Montserrat',sans-serif] font-black leading-none tracking-[-0.04em] text-white/[0.06] select-none"
            style={{ fontSize: 'clamp(3.5rem,9vw,8rem)' }}
          >
            JULY
          </div>
          <div
            className="font-['Montserrat',sans-serif] font-black leading-none tracking-[-0.04em] text-[#e6ce7e] -mt-2 select-none"
            style={{ fontSize: 'clamp(3.5rem,9vw,8rem)' }}
          >
            2026
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          {stats.map(s => (
            <div key={s.label} className="border-l-2 border-[#355663] pl-4">
              <div className="font-mono text-[9px] text-white/25 tracking-[0.15em] uppercase mb-1">{s.label}</div>
              <div className="font-['Montserrat',sans-serif] text-sm font-bold text-white tracking-widest">{s.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function RightPanel({ panel }: { panel: PanelType }) {
  switch (panel) {
    case 'photo-dawn':
      return <PhotoPanel
        gradient="radial-gradient(ellipse at 35% 65%, #1e1200 0%, #0b0e06 45%, #090909 100%)"
        src="/assets/slides/slide-01-dawn.jpg"
      />
    case 'photo-portal':
      return <PhotoPanel
        gradient="radial-gradient(ellipse at 60% 40%, #0c2230 0%, #091820 50%, #090909 100%)"
        src="/assets/slides/slide-03-portal.jpg"
      />
    case 'photo-momentum':
      return <PhotoPanel
        gradient="linear-gradient(145deg, #0a1828 0%, #090909 55%, #0e1f1a 100%)"
        src="/assets/slides/slide-07-momentum.jpg"
      />
    case 'lattice':    return <LatticePanel />
    case 'roadmap':    return <RoadmapPanel />
    case 'verticals':  return <VerticalsPanel />
    case 'terminal':   return <TerminalPanel />
    case 'countdown':  return <CountdownPanel />
    case 'wave-timeline': return <WaveTimeline />
    default:           return null
  }
}

export default function SplitSlider() {
  const N = SLIDES.length
  const [cur, setCur] = useState(0)
  const [anim, setAnim] = useState(false)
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
    transform: `translateY(${y}vh)`,
    transition: anim ? `transform ${DURATION}ms ${EASE}` : 'none',
    willChange: 'transform' as const,
  })

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-[#090909]"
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

      <nav className="absolute right-5 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3" aria-label="Slide navigation">
        {SLIDES.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i+1}: ${s.label}`}
            className="group relative flex items-center"
          >
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: i === cur ? '6px' : '4px',
                height: i === cur ? '6px' : '4px',
                backgroundColor: i === cur ? '#e6ce7e' : 'rgba(255,255,255,0.2)',
                boxShadow: i === cur ? '0 0 8px rgba(230,206,126,0.5)' : 'none',
              }}
            />
          </button>
        ))}
      </nav>

      <div className="absolute bottom-8 left-12 z-20 font-mono text-[10px] tracking-[0.1em] text-white/20 select-none">
        <span className="text-[#e6ce7e]">{String(cur+1).padStart(2,'0')}</span>
        <span className="mx-2 opacity-50">/</span>
        <span>{String(N).padStart(2,'0')}</span>
      </div>
    </div>
  )
}