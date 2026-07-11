"use client"
import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X, MoreVertical } from 'lucide-react'
import SovereignNav, {
  NAV_BLOCKS,
  isChildActive,
  initialOpenGroups,
  linkColorClass,
  StatusBadge,
  DEEP_BRONZE,
  PREMIUM_GOLD,
} from './SovereignNav'
import AccessRail from './AccessRail'
import { isSliderConverting } from './sliderConversion'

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

  // During a slider-originated quiet conversion the URL is /product but the
  // homepage SplitSlider is still mounted and owns the converted surface. Keep
  // bypassing so the tree structure is unchanged and the slider isn't remounted.
  const sliderConverting = pathname === '/product' && isSliderConverting()

  if (isHome || sliderConverting) {
    return <>{children}</>
  }

  const toggleGroup = (label: string) =>
    setOpenGroups((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]))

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
      <SovereignNav
        activePath={pathname}
        collapsed={collapsed}
        openGroups={openGroups}
        onToggleCollapse={toggleCollapsed}
        onToggleGroup={toggleGroup}
      />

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
      <AccessRail />

      {/* Content Area - left padding tracks the collapsible nav width on desktop */}
      <div className={`pt-[96px] pb-[168px] lg:pb-[120px] min-h-screen lg:pr-[72px] transition-[padding] duration-300 ${collapsed ? 'lg:pl-[72px]' : 'lg:pl-[280px]'}`}>
        {children}
      </div>
    </div>
  )
}
