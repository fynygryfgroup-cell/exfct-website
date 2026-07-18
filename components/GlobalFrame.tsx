"use client"
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import ChromeBars from './ChromeBars'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'

// Universal institutional chrome.
//
// The top/bottom bars are present on EVERY surface — the opening slider AND
// every static page — so the chrome reads identically everywhere. The 50px
// left/right word-strips are hidden on the slider (homepage) and emerge only on
// static pages.
export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'

  const [leftMobileOpen, setLeftMobileOpen] = useState(false)
  const [rightMobileOpen, setRightMobileOpen] = useState(false)
  const [railOpen, setRailOpen] = useState<string | null>(null)

  return (
    <div className="relative min-h-screen" style={{ background: '#050505' }}>
      {/* Universal bars — fixed, never animate, present on every surface. */}
      <ChromeBars
        onWordmarkTap={() => setLeftMobileOpen(true)}
        onMenuTap={() => setRightMobileOpen(true)}
        showCommit={!isHome}
      />

      {/* Left/right frames — hidden on the slider, present on static pages. */}
      {!isHome && (
        <>
          <SovereignNav
            activePath={pathname}
            mobileOpen={leftMobileOpen}
            onMobileClose={() => setLeftMobileOpen(false)}
          />
          <AccessRail
            mobileOpen={rightMobileOpen}
            onMobileClose={() => setRightMobileOpen(false)}
            open={railOpen}
            setOpen={setRailOpen}
          />
        </>
      )}

      {isHome ? (
        // Slider owns its full-bleed content; the fixed bars overlay it.
        children
      ) : (
        <div className="min-h-screen pt-[96px] pb-[64px] lg:pb-[120px] lg:pl-[50px] lg:pr-[50px]">
          {children}
        </div>
      )}
    </div>
  )
}
