"use client"
import { useCallback, useEffect, useRef, useState } from 'react'
import WaveTimeline from './WaveTimeline';
import LatticePanel from './LatticePanel';
import TerminalPanel from './TerminalPanel';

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
    body: "The Vanguard Cohort is an application-only consortium of seven General Counsels and CISOs who actively shape the Interceptor roadmap. Their front-line intelligence on enterprise AI breach attempts becomes the signal that keeps the infrastructure ahead of the regulatory curve. Members don't wait for the roadmap. They build it.",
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

      {/* Right-side navigation: slider dots + separator + interior nav dots */}
      <nav className="absolute right-5 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3" aria-label="Slide navigation">
        {/* 9 slider navigation dots */}
        <div className="flex flex-col gap-3">
          {SLIDES.map((s, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i+1}: ${s.label}`}
              className="group relative flex items-center justify-center"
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
        </div>

        {/* Separator between slider dots and interior nav */}
        <div 
          className="w-[16px] h-[1px] mx-auto"
          style={{ backgroundColor: 'rgba(53, 86, 99, 0.35)' }}
        />

        {/* 5 interior navigation dots with hover labels */}
        <div className="flex flex-col gap-3">
          {INTERIOR_NAV.map((item, i) => (
            <button
              key={item.key}
              onClick={() => window.location.href = item.key}
              aria-label={`Go to ${item.label} page`}
              className="group relative flex items-center justify-center"
            >
              <span
                className="block w-[8px] h-[8px] rounded-[1px] bg-white/15 transition-all duration-300 group-hover:bg-[#e6ce7e] group-hover:shadow-[0_0_10px_rgba(230,206,126,0.4)]"
              />
              {/* Hover label */}
              <span className="absolute right-full mr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <span className="bg-[#090909] border border-[#355663] px-3 py-1.5 text-[10px] font-medium tracking-wider uppercase text-[#e6ce7e] whitespace-nowrap">
                  {item.label}
                </span>
              </span>
            </button>
          ))}
        </div>
      </nav>

      <div className="absolute bottom-8 left-12 z-20 font-mono text-[10px] tracking-[0.1em] text-white/20 select-none">
        <span className="text-[#e6ce7e]">{String(cur+1).padStart(2,'0')}</span>
        <span className="mx-2 opacity-50">/</span>
        <span>{String(N).padStart(2,'0')}</span>
      </div>
    </div>
  )
}