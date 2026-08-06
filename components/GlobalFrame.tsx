"use client"
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import ChromeBars from './ChromeBars'
import SovereignNav from './SovereignNav'
import AccessRail from './AccessRail'
import SubBar from './SubBar'
import SystemConsole from './SystemConsole'
import { HomeViewProvider } from './HomeViewContext'
import { FRAME } from '@/lib/frame'

const CONTENT_TOP = FRAME.top + FRAME.subBar

export default function GlobalFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [consoleOpen, setConsoleOpen] = useState(false)

  return (
    <HomeViewProvider>
      <div className="relative min-h-screen" style={{ background: '#050505' }}>
        <ChromeBars />

        <SovereignNav activePath={pathname} />
        <AccessRail />
        <SubBar onConsoleOpen={() => setConsoleOpen(true)} />
        {consoleOpen && <SystemConsole onClose={() => setConsoleOpen(false)} />}

        {isHome ? (
          <div
            className="pt-[96px] pb-[64px] lg:pb-[120px]"
            style={{ paddingTop: CONTENT_TOP, height: '100svh' }}
          >
            {children}
          </div>
        ) : (
          <div
            className="min-h-screen pb-[64px] lg:pb-[120px]"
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
@media (min-width:${FRAME.desktopMin}px){
  .rft-content{margin-left:${FRAME.left}px;margin-right:${FRAME.right}px;}
}
`
