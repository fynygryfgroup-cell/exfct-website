"use client"
import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Menu, X, MoreVertical, ChevronDown,
  PanelLeftClose, PanelLeftOpen,
  LayoutGrid, Boxes, Vault, ShieldAlert, Layers, Scale, HeartPulse,
  Landmark, Building2, Globe, Map, Users, BookOpen, Eye, Tag, Gavel,
  Mail, LogIn, PlayCircle,
  type LucideIcon,
} from 'lucide-react'

// Bronze Hierarchy (RFT-143) — no Slate text on nav links.
// Bronze Gold (#c4a35a) = default link, applied via Tailwind arbitrary classes.
const PREMIUM_GOLD = '#e6ce7e'  // hover / active / LIVE
const DEEP_BRONZE = '#a0906a'   // headers + non-live links

interface NavChild {
  label: string
  href: string
  Icon: LucideIcon
  nonLive?: boolean
}

interface NavEntry {
  label: string
  href: string
  Icon: LucideIcon
  dot?: boolean
  badge?: { label: string; live: boolean }
  nonLive?: boolean
  children?: NavChild[]
}

interface NavBlock {
  header: string
  entries: NavEntry[]
}

const NAV_BLOCKS: NavBlock[] = [
  {
    header: 'Core Infrastructure',
    entries: [
      { label: 'Platform', href: '/product', Icon: LayoutGrid },
      { label: 'Architecture', href: '/architecture', Icon: Boxes },
      { label: 'Sovereign Vault', href: '/sub-vault', Icon: Vault, dot: true },
      { label: 'Interceptor Core', href: '/interceptor', Icon: ShieldAlert, nonLive: true, badge: { label: 'PRE-ORDER', live: false } },
    ],
  },
  {
    header: 'Vertical Enforcement',
    entries: [
      {
        label: 'Verticals', href: '/verticals', Icon: Layers,
        children: [
          { label: 'Legal', href: '/verticals/legal', Icon: Scale, nonLive: true },
          { label: 'Healthcare', href: '/verticals/healthcare', Icon: HeartPulse, nonLive: true },
          { label: 'Finance', href: '/verticals/finance', Icon: Landmark, nonLive: true },
          { label: 'Government', href: '/verticals/government', Icon: Building2, nonLive: true },
          { label: 'EU Standard', href: '/eu-coverage', Icon: Globe },
        ],
      },
    ],
  },
  {
    header: 'Ecosystem & Intel',
    entries: [
      { label: 'Roadmap', href: '/roadmap', Icon: Map },
      { label: 'Vanguard', href: '/vanguard', Icon: Users },
      { label: 'Resources', href: '/resources', Icon: BookOpen },
      { label: 'Providence', href: '/providence', Icon: Eye, nonLive: true },
    ],
  },
  {
    header: 'Governance & Access',
    entries: [
      { label: 'Pricing', href: '/pricing', Icon: Tag },
      {
        label: 'Legal', href: '/privacy', Icon: Gavel,
        children: [
          { label: 'Privacy', href: '/privacy', Icon: Gavel },
          { label: 'Terms', href: '/terms', Icon: Gavel },
          { label: 'MSA', href: '/msa', Icon: Gavel },
          { label: 'Cancellation', href: '/cancellation', Icon: Gavel },
          { label: 'Safe Harbor', href: '/safe-harbor', Icon: Gavel },
        ],
      },
      { label: 'Contact', href: '/contact', Icon: Mail },
      { label: 'Login', href: '/login', Icon: LogIn },
      { label: 'Demo', href: '/demo', Icon: PlayCircle },
    ],
  },
]

const isChildActive = (entry: NavEntry, pathname: string) =>
  entry.children?.some((c) => c.href === pathname) ?? false

// Groups whose children contain the active route should start expanded.
const initialOpenGroups = (pathname: string) =>
  NAV_BLOCKS.flatMap((b) => b.entries)
    .filter((e) => e.children && (e.href === pathname || isChildActive(e, pathname)))
    .map((e) => e.label)

function StatusBadge({ label, live }: { label: string; live: boolean }) {
  return (
    <span
      className="ml-2 inline-flex items-center border px-[5px] py-[1px] text-[9px] uppercase leading-none"
      style={{
        fontWeight: 500,
        letterSpacing: '0.1em',
        borderColor: live ? PREMIUM_GOLD : DEEP_BRONZE,
        color: live ? PREMIUM_GOLD : DEEP_BRONZE,
      }}
    >
      {label}
    </span>
  )
}

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [identityOpen, setIdentityOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [openGroups, setOpenGroups] = useState<string[]>(() => initialOpenGroups(pathname))
  const identityRef = useRef<HTMLDivElement>(null)
  const isHome = pathname === '/'

  // Restore collapsed preference after mount (avoids SSR hydration mismatch).
  useEffect(() => {
    const stored = window.localStorage.getItem('rtfct-nav-collapsed')
    if (stored === '1') setCollapsed(true)
  }, [])

  // Persist only on an explicit user toggle so the mount-time default never
  // clobbers the stored preference before the restore effect applies it.
  const toggleCollapsed = () => {
    const next = !collapsed
    setCollapsed(next)
    window.localStorage.setItem('rtfct-nav-collapsed', next ? '1' : '0')
  }

  // Keep the group containing the active route expanded on navigation.
  useEffect(() => {
    const active = initialOpenGroups(pathname)
    if (active.length) setOpenGroups((prev) => Array.from(new Set([...prev, ...active])))
  }, [pathname])

  useEffect(() => {
    if (!identityOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (identityRef.current && !identityRef.current.contains(e.target as Node)) {
        setIdentityOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [identityOpen])

  if (isHome) {
    return <>{children}</>
  }

  const toggleGroup = (label: string) =>
    setOpenGroups((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]))

  const linkColorClass = (active: boolean, nonLive?: boolean) =>
    active
      ? 'text-[#e6ce7e]'
      : nonLive
        ? 'text-[#a0906a] hover:text-[#e6ce7e]'
        : 'text-[#c4a35a] hover:text-[#e6ce7e]'

  return (
    <div className="relative min-h-screen bg-[#0f1f2a]">
      {/* Top Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[96px] max-h-[96px] overflow-hidden z-[100]"
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          pointerEvents: 'none'
        }}
      >
        <div className="absolute top-0 left-0 h-full flex items-start pl-6 pointer-events-auto z-[101]">
          <Link href="/" aria-label="RTFCT home">
            <img
              src="/assets/slides/RFT-wordmark-white.svg"
              alt="RTFCT"
              className="h-[67px] max-h-[67px] w-auto"
              style={{ filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.14))' }}
            />
          </Link>
        </div>
      </div>

      {/* Mobile Control Bar - positioned above bottom frame, below 1024px only */}
      <div
        className="fixed left-0 right-0 h-[48px] z-[45] flex items-center justify-between px-4 lg:hidden"
        style={{
          bottom: '120px',
          background: '#f5f0e8',
          borderTop: '1px solid rgba(53, 86, 99, 1.0)',
        }}
      >
        {/* Hamburger - Left */}
        <button
          onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setIdentityOpen(false) }}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X size={24} style={{ color: 'rgba(53, 86, 99, 0.6)' }} /> : <Menu size={24} style={{ color: 'rgba(53, 86, 99, 0.6)' }} />}
        </button>

        {/* 3-Dot - Right */}
        <div className="relative" ref={identityRef}>
          <button
            onClick={() => { setIdentityOpen(!identityOpen); setMobileMenuOpen(false) }}
            aria-label="Identity menu"
          >
            <MoreVertical size={24} style={{ color: 'rgba(53, 86, 99, 0.6)' }} />
          </button>

          {/* Identity Dropdown */}
          {identityOpen && (
            <div
              className="absolute bottom-[48px] right-0 w-[120px] py-2 px-3 rounded shadow-lg flex flex-col gap-2"
              style={{ background: '#f5f0e8', border: '1px solid rgba(53, 86, 99, 0.3)' }}
            >
              {[{ label: 'LOGIN', href: '/login' }, { label: 'DEMO', href: '/demo' }].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIdentityOpen(false)}
                  className="block text-[10px] uppercase text-center transition-colors duration-200 text-[#0f1f2a]/60 hover:text-[#e6ce7e]"
                  style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", letterSpacing: '0.12em' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Left Bar - institutional tiered nav (hidden on mobile) */}
      <div
        className={`fixed top-[96px] left-0 bottom-[120px] z-[99] hidden lg:block transition-[width] duration-300 ${collapsed ? 'w-[72px]' : 'w-[280px]'}`}
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRight: '1px solid rgba(255, 255, 255, 0.2)',
        }}
      >
        {/* Collapse toggle */}
        <div className={`flex ${collapsed ? 'justify-center' : 'justify-end pr-[16px]'} pt-[16px]`}>
          <button
            onClick={toggleCollapsed}
            aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
            title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
            className="text-[#a0906a] hover:text-[#e6ce7e] transition-colors duration-200"
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        <nav className="h-[calc(100%-52px)] overflow-y-auto overflow-x-hidden pb-[24px]">
          {NAV_BLOCKS.map((block, bi) => (
            <div key={block.header} className={bi === 0 ? 'mt-[8px]' : 'mt-[24px]'}>
              {/* Block header (hidden when collapsed) */}
              {!collapsed ? (
                <p
                  className="pl-[32px] pr-[16px] mb-[12px] text-[11px] uppercase"
                  style={{ color: DEEP_BRONZE, fontWeight: 300, letterSpacing: '0.12em' }}
                >
                  {block.header}
                </p>
              ) : (
                bi > 0 && <div className="mx-auto mb-[12px] w-[24px] h-[1px]" style={{ background: 'rgba(160,144,106,0.3)' }} />
              )}

              <ul>
                {block.entries.map((entry) => {
                  const active = pathname === entry.href
                  const childActive = isChildActive(entry, pathname)
                  const open = openGroups.includes(entry.label)
                  const { Icon } = entry

                  // Accordion group (has children)
                  if (entry.children) {
                    return (
                      <li key={entry.label} className="relative">
                        {collapsed ? (
                          <Link
                            href={entry.href}
                            title={entry.label}
                            className={`relative flex items-center justify-center h-[40px] transition-colors duration-200 ${linkColorClass(active || childActive)}`}
                          >
                            <Icon size={18} strokeWidth={1.5} />
                            {(active || childActive) && (
                              <span className="absolute left-0 top-0 bottom-0 w-[1px]" style={{ background: PREMIUM_GOLD }} aria-hidden="true" />
                            )}
                          </Link>
                        ) : (
                          <>
                            <button
                              onClick={() => toggleGroup(entry.label)}
                              aria-expanded={open}
                              className={`relative w-full flex items-center gap-[10px] py-[7px] pl-[32px] pr-[16px] text-[13px] transition-colors duration-200 ${linkColorClass(active || childActive)}`}
                              style={{ fontWeight: 400, letterSpacing: '0.04em' }}
                            >
                              <Icon size={15} strokeWidth={1.5} />
                              <span className="flex-1 text-left">{entry.label}</span>
                              <ChevronDown size={13} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                              {(active || childActive) && (
                                <span className="absolute left-0 top-0 bottom-0 w-[1px]" style={{ background: PREMIUM_GOLD }} aria-hidden="true" />
                              )}
                            </button>
                            {open && (
                              <ul>
                                {entry.children.map((child) => {
                                  const cActive = pathname === child.href
                                  return (
                                    <li key={child.label} className="relative">
                                      <Link
                                        href={child.href}
                                        className={`relative block py-[6px] pl-[58px] pr-[16px] text-[12px] transition-colors duration-200 ${linkColorClass(cActive, child.nonLive)}`}
                                        style={{ fontWeight: 300, letterSpacing: '0.04em' }}
                                      >
                                        {child.label}
                                      </Link>
                                      {cActive && (
                                        <span className="absolute left-0 top-0 bottom-0 w-[1px]" style={{ background: PREMIUM_GOLD }} aria-hidden="true" />
                                      )}
                                    </li>
                                  )
                                })}
                              </ul>
                            )}
                          </>
                        )}
                      </li>
                    )
                  }

                  // Leaf entry
                  return (
                    <li key={entry.label} className="relative">
                      <Link
                        href={entry.href}
                        title={collapsed ? entry.label : undefined}
                        className={`relative flex items-center transition-colors duration-200 ${linkColorClass(active, entry.nonLive)} ${collapsed ? 'justify-center h-[40px]' : 'gap-[10px] py-[7px] pl-[32px] pr-[16px] text-[13px]'}`}
                        style={collapsed ? undefined : { fontWeight: 400, letterSpacing: '0.04em' }}
                      >
                        <span className="relative flex items-center">
                          <Icon size={collapsed ? 18 : 15} strokeWidth={1.5} />
                          {collapsed && entry.dot && (
                            <span
                              className="absolute rounded-full"
                              style={{ width: 6, height: 6, background: PREMIUM_GOLD, top: -2, right: -3 }}
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        {!collapsed && <span className="flex-1">{entry.label}</span>}
                        {!collapsed && entry.dot && (
                          <span className="inline-block rounded-full" style={{ width: 6, height: 6, background: PREMIUM_GOLD }} aria-hidden="true" />
                        )}
                        {!collapsed && entry.badge && <StatusBadge label={entry.badge.label} live={entry.badge.live} />}
                        {active && (
                          <span className="absolute left-0 top-0 bottom-0 w-[1px]" style={{ background: PREMIUM_GOLD }} aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Mobile Overlay Nav - Full screen, triggered from Control Bar hamburger */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[44] bg-[#0f1f2a]/95 flex flex-col items-center lg:hidden overflow-y-auto" style={{ top: '96px', bottom: '120px' }} onClick={() => setMobileMenuOpen(false)}>
          <nav className="w-full max-w-[320px] px-8 py-10" onClick={(e) => e.stopPropagation()}>
            {NAV_BLOCKS.map((block) => (
              <div key={block.header} className="mb-8">
                <p
                  className="mb-4 text-[10px] uppercase"
                  style={{ color: DEEP_BRONZE, fontWeight: 300, letterSpacing: '0.12em' }}
                >
                  {block.header}
                </p>
                <ul className="flex flex-col gap-4">
                  {block.entries.map((entry) => {
                    // On mobile, accordion groups collapse to a single hub link.
                    const active = pathname === entry.href || isChildActive(entry, pathname)
                    return (
                      <li key={entry.label} className="flex items-center">
                        <Link
                          href={entry.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`text-[14px] uppercase tracking-[0.12em] transition-colors duration-200 ${linkColorClass(active, entry.nonLive)}`}
                          style={{ fontWeight: 400 }}
                        >
                          {entry.label}
                        </Link>
                        {entry.dot && (
                          <span className="ml-2 inline-block rounded-full" style={{ width: 6, height: 6, background: PREMIUM_GOLD }} aria-hidden="true" />
                        )}
                        {entry.badge && <StatusBadge label={entry.badge.label} live={entry.badge.live} />}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      )}

      {/* Bottom Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 h-[120px] max-h-[120px] overflow-hidden z-[100]"
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.2)',
          pointerEvents: 'none'
        }}
      >
        <div className="absolute bottom-0 left-[24px] h-full flex items-end pointer-events-auto">
          <img
            src="/assets/slides/CIV-wordmark-white.svg"
            alt="CIVITAS"
            className="h-[86px] max-h-[86px] w-auto"
            style={{ filter: 'drop-shadow(0 0 14px rgba(53, 86, 99, 0.35))' }}
          />
        </div>
      </div>

      {/* Right Bar - Sovereign Access Rail - 72px (hidden on mobile) */}
      <div
        className="fixed top-[96px] right-0 bottom-[120px] w-[72px] z-[100] hidden lg:flex flex-col justify-between items-center"
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '0 12px',
          overflow: 'hidden',
          pointerEvents: 'auto'
        }}
      >
        {/* Access Ladder - Top */}
        <div className="mt-[16px] flex flex-col items-center gap-[12px]">
          {[
            { label: 'LOGIN', href: '/login' },
            { label: 'DEMO', href: '/demo' },
            { label: 'APPLY', href: '/vanguard' },
            { label: 'CONTACT', href: '/contact' },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-montserrat text-[10px] leading-none uppercase text-center transition-colors duration-200 text-[#f5f0e8]/60 hover:text-[#e6ce7e]"
              style={{ letterSpacing: '0.12em' }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* VLT Pulse - Static Line */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: '160px',
            bottom: '160px',
            width: '1px',
            background: 'rgba(230, 206, 126, 0.15)',
          }}
        />

        {/* Provenance Stack - Bottom */}
        <div className="mb-[16px] flex flex-col items-center gap-[3px]">
          <Link
            href="/privacy"
            className="font-montserrat text-[10px] leading-[1.25] uppercase text-center transition-colors duration-200 text-[#f5f0e8]/60 hover:text-[#e6ce7e]"
            style={{ letterSpacing: '0.12em' }}
          >
            PRIVACY
          </Link>
          <Link
            href="/terms"
            className="font-montserrat text-[10px] leading-[1.25] uppercase text-center transition-colors duration-200 text-[#f5f0e8]/60 hover:text-[#e6ce7e]"
            style={{ letterSpacing: '0.12em' }}
          >
            TERMS
          </Link>
          {/* Provenance Rule */}
          <div style={{ width: '32px', height: '1px', background: 'rgba(245, 240, 232, 0.35)', margin: '6px 0' }} />
          <span
            className="font-montserrat text-[10px] leading-[1.25] uppercase text-center"
            style={{ letterSpacing: '0.04em', color: 'rgba(245, 240, 232, 0.6)' }}
          >
            LLC CIVITAS &copy; 2026
          </span>
        </div>
      </div>

      {/* Content Area - left padding tracks the collapsible nav width on desktop */}
      <div className={`pt-[96px] pb-[168px] lg:pb-[120px] min-h-screen lg:pr-[72px] transition-[padding] duration-300 ${collapsed ? 'lg:pl-[72px]' : 'lg:pl-[280px]'}`}>
        {children}
      </div>
    </div>
  )
}
