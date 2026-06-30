"use client"
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'

  const marketingRoutes = ['/why-rtfct', '/pricing', '/contact', '/compliance', '/verticals', '/resources', '/interceptor', '/vanguard', '/test-page']
  const isMarketing = marketingRoutes.some((route) => pathname === route || pathname.startsWith(route + '/'))

  if (isHome || isMarketing) {
    return <>{children}</>
  }
  
  return (
    <div className="relative min-h-screen bg-[#090909]">
      {/* Top Bar - 96px */}
      <div 
        className="fixed top-0 left-0 right-0 h-[96px] z-[100]" 
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          pointerEvents: 'none'
        }}
      >
        <div className="absolute top-0 left-0 h-full flex items-center pl-6 pointer-events-auto z-[101]">
          <Link href="/">
            <img 
              src="/assets/slides/RFT-wordmark-white.svg" 
              alt="RTFCT" 
              className="h-[72px]"
              style={{ filter: 'drop-shadow(0 0 12px rgba(230, 206, 126, 0.25))' }}
            />
          </Link>
        </div>
      </div>
      
      {/* Left Bar - 240px */}
      <div 
        className="fixed top-[96px] left-0 bottom-0 w-[240px] z-[99]" 
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRight: '1px solid rgba(255, 255, 255, 0.2)',
          pointerEvents: 'none'
        }}
      >
        {/* Nav Links - starts below top bar */}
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
          
          {/* Divider */}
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
          
          {/* Divider */}
          <div className="mt-[24px] mb-[24px] w-[40px] h-[1px]" style={{ backgroundColor: 'rgba(53, 86, 99, 0.25)' }} />
          
          {/* Vanguard Link */}
          <Link 
            href="[VANGUARD_INTAKE_URL]"
            className="text-[10px] font-light tracking-[0.2em] uppercase text-[#355663] hover:text-[#e6ce7e] transition-colors duration-200"
            style={{ letterSpacing: '0.2em', pointerEvents: 'auto' }}
          >
            APPLY FOR VANGUARD
          </Link>
        </nav>
      </div>
      
      {/* Bottom Bar - 120px */}
      <div 
        className="fixed bottom-0 left-0 right-0 h-[120px] z-[100]" 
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
            src="/assets/slides/RFT-wordmark-white.svg" 
            alt="RTFCT" 
            className="h-[96px]"
            style={{ filter: 'drop-shadow(0 0 14px rgba(53, 86, 99, 0.35))' }}
          />
        </div>
      </div>
      
      {/* Right Bar - 48px */}
      <div 
        className="fixed top-0 right-0 bottom-0 w-[48px] z-[100]" 
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
          pointerEvents: 'none'
        }}
      />
      
      {/* Content Area */}
      <div className="pt-[96px] pl-[240px] pb-[120px] pr-[48px] min-h-screen">
        {children}
      </div>
    </div>
  )
}
