"use client"
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import ChromeBars from './ChromeBars'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'

// Universal institutional chrome.
//
// The top/bottom bars (Prague 96px top rail, 120px bottom rail) are present on
// EVERY surface — the opening slider AND every static page — so the chrome
// reads identically everywhere. The only frameless surface is the intro
// animation (Preloader), which hides the bars for its short duration via the
// `rft-hero-intro` body class. The 50px left/right word-strips are hidden on
// the slider (homepage) and emerge only on static pages.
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
        // Homepage slider is locked WITHIN the universal rails: the top-bar
        // (96px) and bottom-bar (64px mobile / 120px desktop) clearance is
        // reserved so the slider viewport sits between the bars, not behind
        // them. No left/right word-strips on the slider. The intro animation
        // (Preloader) hides the bars for its duration via `rft-hero-intro`.
        <div
          className="pt-[96px] pb-[64px] lg:pb-[120px]"
          style={{ height: '100svh' }}
        >
          {children}
        </div>
      ) : (
        <div className="min-h-screen pt-[96px] pb-[64px] lg:pb-[120px] lg:pl-[50px] lg:pr-[50px]">
          {children}
        </div>
      )}
    </div>
  )
}
