"use client"
import { FRAME, HAIRLINE } from '@/lib/frame'

interface SovereignNavProps {
  activePath?: string
}

export default function SovereignNav({ activePath }: SovereignNavProps) {
  void activePath
  return (
    <>
      <aside className="rft-leftrail rft-desktop-frame" aria-hidden="true" style={{ background: '#050505' }} />
      <style dangerouslySetInnerHTML={{ __html: NAV_CSS }} />
    </>
  )
}

const NAV_CSS = `
.rft-desktop-frame{display:none;}
@media (min-width:${FRAME.desktopMin}px){
  .rft-leftrail.rft-desktop-frame{display:block;}
  .rft-leftrail{position:fixed;top:${FRAME.top + FRAME.subBar}px;bottom:${FRAME.bottom}px;left:0;width:${FRAME.left}px;z-index:110;border-right:1px solid ${HAIRLINE};}
}
`
