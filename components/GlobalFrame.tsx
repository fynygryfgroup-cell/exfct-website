"use client"
import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X, MoreVertical } from 'lucide-react'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [navOpen, setNavOpen] = useState(false)
  const [identityOpen, setIdentityOpen] = useState(false)
  const identityRef = useRef<HTMLDivElement>(null)
  const isHome = pathname === '/'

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

  // Close the drawer whenever the route changes so it never lingers open across
  // a static-page transition.
  useEffect(() => {
    setNavOpen(false)
    setIdentityOpen(false)
  }, [pathname])

  if (isHome) {
    return <>{children}</>
  }

  return (
    <div className="relative min-h-screen bg-[#0f1f2a]">
      {/* Top Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[96px] max-h-[96px] overflow-hidden z-[100] flex items-center justify-between"
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          pointerEvents: 'none',
        }}
      >
        <div className="flex items-center gap-4 pl-6 pointer-events-auto">
          {/* Hamburger — toggles the left nav drawer at every breakpoint. */}
          <button
            onClick={() => { setNavOpen((v) => !v); setIdentityOpen(false) }}
            aria-label={navOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={navOpen}
            className="flex items-center justify-center p-2 -ml-2"
          >
            {navOpen
              ? <X size={26} style={{ color: 'rgba(255,255,255,0.85)' }} />
              : <Menu size={26} style={{ color: 'rgba(255,255,255,0.85)' }} />}
          </button>

          <Link href="/" aria-label="RTFCT home">
            <img
              src="/assets/slides/RFT-wordmark-white.svg"
              alt="RTFCT"
              className="h-[clamp(38px,5.5vw,60px)] max-h-full w-auto max-w-[45vw] object-contain"
              style={{ filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.14))' }}
            />
          </Link>
        </div>

        {/* Identity (LOGIN) — mobile only; desktop uses the right Access Rail. */}
        <div className="relative pr-4 pointer-events-auto lg:hidden" ref={identityRef}>
          <button
            onClick={() => { setIdentityOpen((v) => !v); setNavOpen(false) }}
            aria-label="Identity menu"
            className="flex items-center justify-center p-2"
          >
            <MoreVertical size={24} style={{ color: 'rgba(255,255,255,0.7)' }} />
          </button>

          {identityOpen && (
            <div
              className="absolute top-full right-0 mt-2 w-[120px] py-2 px-3 rounded shadow-lg flex flex-col gap-2"
              style={{ background: '#f5f0e8', border: '1px solid rgba(53, 86, 99, 0.3)' }}
            >
              {[{ label: 'LOGIN', href: '/login' }].map((item) => (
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

      {/* Backdrop — dims content while the nav drawer is open. */}
      <div
        onClick={() => setNavOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[98] bg-black/50 transition-opacity duration-300 ${
          navOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Left nav — hamburger-triggered drawer (no permanent 280px column). */}
      <SovereignNav activePath={pathname} open={navOpen} onNavigate={() => setNavOpen(false)} />

      {/* Bottom Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 h-[120px] max-h-[120px] overflow-hidden z-[100] flex items-end"
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.2)',
          pointerEvents: 'none',
        }}
      >
        <div className="pl-6 pointer-events-auto">
          <img
            src="/assets/slides/CIV-wordmark-white.svg"
            alt="CIVITAS"
            className="h-[clamp(48px,7vw,80px)] max-h-full w-auto max-w-[70vw] object-contain"
            style={{ filter: 'drop-shadow(0 0 14px rgba(53, 86, 99, 0.35))' }}
          />
        </div>
      </div>

      {/* Right Bar - Sovereign Access Rail - 72px (hidden on mobile) */}
      <AccessRail />

      {/* Content Area - full width; the left nav is a drawer, not a column. */}
      <div className="pt-[96px] pb-[168px] lg:pb-[120px] min-h-screen lg:pr-[72px]">
        {children}
      </div>
    </div>
  )
}
