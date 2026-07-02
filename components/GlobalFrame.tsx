"use client"
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <div className="relative min-h-screen bg-[#090909]">
      {/* Top Bar - 96px */}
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
        <div className="absolute top-0 left-0 h-full flex items-center pl-6 pointer-events-auto z-[101]">
          <img 
            src="/assets/slides/RFT-wordmark-white.svg" 
            alt="RTFCT" 
            className="h-[72px] max-h-[72px] w-auto"
            style={{ filter: 'drop-shadow(0 0 12px rgba(230, 206, 126, 0.25))' }}
          />
        </div>
      </div>

      {/* Mobile Hamburger - positioned outside top frame DOM */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-0 right-0 h-[96px] flex items-center pr-6 z-[102] lg:hidden"
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
      >
        {mobileMenuOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
      </button>
      
      {/* Left Bar - 240px (hidden on mobile) */}
      <div 
        className="fixed top-[96px] left-0 bottom-0 w-[240px] z-[99] hidden lg:block" 
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRight: '1px solid rgba(255, 255, 255, 0.2)',
          pointerEvents: 'none'
        }}
      >
        <nav className="pt-[48px] pl-[32px] pointer-events-auto">
          <ul className="space-y-[28px]">
            {[
              { label: 'PRODUCT', href: '/product' },
              { label: 'ARCHITECTURE', href: '/architecture' },
              { label: 'DEPLOY', href: '/pricing' },
              { label: 'VERTICALS', href: '/verticals' },
              { label: 'ROADMAP', href: '/roadmap' },
            ].map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.label}>
                  <Link 
                    href={item.href}
                    className={`text-[11px] font-light tracking-[0.18em] uppercase ${isActive ? 'text-[#e6ce7e] border-l-2 border-[#e6ce7e] pl-[32px]' : 'text-white text-opacity-45 hover:text-[#e6ce7e] transition-colors duration-200'}`}
                    style={{ letterSpacing: '0.18em' }}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          
          <div className="mt-[24px] mb-[24px] w-[40px] h-[1px]" style={{ backgroundColor: 'rgba(53, 86, 99, 0.25)' }} />
          
          <ul className="space-y-[28px]">
            {[
              { label: 'COMPLIANCE', href: '/compliance' },
              { label: 'WHY RTFCT', href: '/why-rtfct' },
              { label: 'CONTACT', href: '/contact' },
            ].map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.label}>
                  <Link 
                    href={item.href}
                    className={`text-[11px] font-light tracking-[0.18em] uppercase ${isActive ? 'text-[#e6ce7e] border-l-2 border-[#e6ce7e] pl-[32px]' : 'text-white text-opacity-45 hover:text-[#e6ce7e] transition-colors duration-200'}`}
                    style={{ letterSpacing: '0.18em' }}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          
          <div className="mt-[24px] mb-[24px] w-[40px] h-[1px]" style={{ backgroundColor: 'rgba(53, 86, 99, 0.25)' }} />
          
          <Link 
            href="/vanguard"
            className="text-[10px] font-light tracking-[0.2em] uppercase text-[#355663] hover:text-[#e6ce7e] transition-colors duration-200"
            style={{ letterSpacing: '0.2em', pointerEvents: 'auto' }}
          >
            APPLY FOR VANGUARD
          </Link>
        </nav>
      </div>

      {/* Mobile Overlay Nav */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[98] bg-[#090909]/95 flex flex-col items-center justify-center lg:hidden">
          <nav className="flex flex-col items-center gap-6">
            {[
              { label: 'PRODUCT', href: '/product' },
              { label: 'ARCHITECTURE', href: '/architecture' },
              { label: 'DEPLOY', href: '/pricing' },
              { label: 'VERTICALS', href: '/verticals' },
              { label: 'ROADMAP', href: '/roadmap' },
              { label: 'COMPLIANCE', href: '/compliance' },
              { label: 'WHY RTFCT', href: '/why-rtfct' },
              { label: 'CONTACT', href: '/contact' },
              { label: 'VANGUARD', href: '/vanguard' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[14px] font-light tracking-[0.18em] uppercase ${pathname === item.href ? 'text-[#e6ce7e]' : 'text-white/60 hover:text-[#e6ce7e]'} transition-colors duration-200`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
      
      {/* Bottom Bar - 120px */}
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
        <div className="absolute bottom-0 left-[24px] h-full flex items-center pointer-events-auto">
          <img 
            src="/assets/slides/CIV-wordmark-white.svg" 
            alt="CIVITAS" 
            className="h-[96px] max-h-[96px] w-auto"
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
              className="font-meta text-[10px] leading-none uppercase text-center transition-colors duration-200"
              style={{ 
                letterSpacing: '0.04em',
                color: 'rgba(53, 86, 99, 0.6)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#e6ce7e' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(53, 86, 99, 0.6)' }}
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
            className="font-meta text-[10px] leading-[1.25] uppercase text-center transition-colors duration-200"
            style={{ letterSpacing: '0.04em', color: 'rgba(53, 86, 99, 0.6)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#e6ce7e' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(53, 86, 99, 0.6)' }}
          >
            PRIVACY
          </Link>
          <Link
            href="/terms"
            className="font-meta text-[10px] leading-[1.25] uppercase text-center transition-colors duration-200"
            style={{ letterSpacing: '0.04em', color: 'rgba(53, 86, 99, 0.6)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#e6ce7e' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(53, 86, 99, 0.6)' }}
          >
            TERMS
          </Link>
          {/* Provenance Rule */}
          <div style={{ width: '32px', height: '1px', background: 'rgba(53, 86, 99, 0.4)', margin: '6px 0' }} />
          <span
            className="font-meta text-[10px] leading-[1.25] uppercase text-center"
            style={{ letterSpacing: '0.04em', color: 'rgba(53, 86, 99, 0.6)' }}
          >
            LLC
          </span>
          <span
            className="font-meta text-[10px] leading-[1.25] uppercase text-center"
            style={{ letterSpacing: '0.04em', color: 'rgba(53, 86, 99, 0.6)' }}
          >
            CIVITAS
          </span>
          <span
            className="font-meta text-[10px] leading-[1.25] uppercase text-center"
            style={{ letterSpacing: '0.04em', color: 'rgba(53, 86, 99, 0.6)' }}
          >
            &copy; 2026
          </span>
        </div>
      </div>
      
      {/* Content Area */}
      <div className="pt-[96px] pb-[120px] min-h-screen lg:pl-[240px] lg:pr-[72px]" style={{ minHeight: 'calc(100vh - 216px)' }}>
        {children}
      </div>
    </div>
  )
}
