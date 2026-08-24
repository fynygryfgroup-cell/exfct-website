"use client"
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import ChromeBars from './ChromeBars'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'
import SubBar from './SubBar'
import SubBarBottom from './SubBarBottom'
import SystemConsole from './SystemConsole'
import { HomeViewProvider, useHomeView } from './HomeViewContext'
import { FRAME } from '@/lib/frame'

const CONTENT_TOP = FRAME.top + FRAME.subBar
const CONTENT_BOTTOM = FRAME.bottomMobile + FRAME.subBar
const CONTENT_BOTTOM_DESKTOP = FRAME.bottom + FRAME.subBar

/**
 * The left/right frame rails, hidden while the split-screen slider is showing
 * so it can run edge to edge. Every other surface — static pages and the home
 * Executive view — keeps them.
 */
function SideRails({ activePath, isHome }: { activePath: string; isHome: boolean }) {
  const { view } = useHomeView()
  if (isHome && view === 'deck') return null
  return (
    <>
      <SovereignNav activePath={activePath} />
      <AccessRail />
    </>
  )
}

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [consoleOpen, setConsoleOpen] = useState(false)

  return (
    <HomeViewProvider>
      <div className="relative min-h-screen" style={{ background: '#050505' }}>
        <ChromeBars />

        <SideRails activePath={pathname} isHome={isHome} />
        <SubBar onConsoleOpen={() => setConsoleOpen(true)} />
        <SubBarBottom />
        {consoleOpen && <SystemConsole onClose={() => setConsoleOpen(false)} />}

        {isHome ? (
          <div
            className="rft-frame-body"
            style={{ paddingTop: CONTENT_TOP, height: '100svh' }}
          >
            {children}
          </div>
        ) : (
          <div
            className="min-h-screen rft-frame-body"
            style={{ paddingTop: CONTENT_TOP }}
          >
            <div className="rft-content">{children}</div>
          </div>
        )}

        <style dangerouslySetInnerHTML={{ __html: FRAME_CSS }} />
      </div>
    </HomeViewProvider>
  )
}

const FRAME_CSS = `
.rft-frame-body{padding-bottom:${CONTENT_BOTTOM}px;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-content{margin-left:${FRAME.left}px;margin-right:${FRAME.right}px;}
  .rft-frame-body{padding-bottom:${CONTENT_BOTTOM_DESKTOP}px;}
}
`
