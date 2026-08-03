"use client"
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import ChromeBars from './ChromeBars'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'
import SubBar from './SubBar'
import CtaReveal from './CtaReveal'
import { FRAME } from '@/lib/frame'

// Universal institutional chrome.
//
// The top/bottom bars (Prague 96px top rail, 120px bottom rail) are present on
// EVERY surface — the opening slider AND every static page — so the chrome
// reads identically everywhere. The only frameless surface is the intro
// animation (Preloader), which hides the bars for its short duration via the
// `rft-hero-intro` body class. The 240px left index, the 72px right utility
// rail and the 48px sub-bar are hidden on the slider (homepage) and emerge
// only on static pages.
export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'

  const [leftMobileOpen, setLeftMobileOpen] = useState(false)
  const [rightMobileOpen, setRightMobileOpen] = useState(false)

  return (
    <div className="relative min-h-screen" style={{ background: '#050505' }}>
      {/* Universal bars — fixed, never animate, present on every surface. */}
      <ChromeBars
        onWordmarkTap={() => setLeftMobileOpen(true)}
        onMenuTap={() => setRightMobileOpen(true)}
      />

      {/* Left/right frames + sub-bar — static pages only. */}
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
          />
          <SubBar activePath={pathname} />
        </>
      )}

      {isHome ? (
        // Homepage slider is locked WITHIN the universal rails: the top-bar
        // (96px) and bottom-bar (64px mobile / 120px desktop) clearance is
        // reserved so the slider viewport sits between the bars, not behind
        // them. No side rails and no sub-bar on the slider. The intro
        // animation (Preloader) hides the bars for its duration via
        // `rft-hero-intro`.
        <div
          className="pt-[96px] pb-[64px] lg:pb-[120px]"
          style={{ height: '100svh' }}
        >
          {children}
        </div>
      ) : (
        // Content starts directly under the top bar; the sub-bar is flushed
        // right, so its band is empty above the page's opening kicker.
        <div
          className="min-h-screen pb-[64px] lg:pb-[120px]"
          style={{ paddingTop: FRAME.top }}
        >
          <div className="rft-content">
            <div className="rft-page">{children}</div>
          </div>
        </div>
      )}

      <CtaReveal />

      <style dangerouslySetInnerHTML={{ __html: FRAME_CSS }} />
    </div>
  )
}

// The content zone is inset by the rails on desktop only; below the breakpoint
// the rails collapse into overlays and the content runs full-bleed.
const FRAME_CSS = `
@media (min-width:${FRAME.desktopMin}px){
  .rft-content{margin-left:${FRAME.left}px;margin-right:${FRAME.right}px;}
}
`
