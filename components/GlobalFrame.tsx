"use client"
import { usePathname } from 'next/navigation'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'

  // The homepage renders its own full-bleed slider chrome.
  if (isHome) {
    return <>{children}</>
  }

  return (
    <div className="relative min-h-screen bg-[#090909]">
      {/* Left frame — permanent vertical nav (wordmark + 5 accordion buttons).
          Fixed column on desktop; an in-flow block at the top on mobile. */}
      <SovereignNav activePath={pathname} />

      {/* Right frame — utility buttons + slide-out drawer (desktop only). */}
      <AccessRail />

      {/* Content — padded clear of both fixed frames on desktop. */}
      <div className="min-h-screen lg:pl-[240px] lg:pr-[72px]">
        {children}
      </div>
    </div>
  )
}
