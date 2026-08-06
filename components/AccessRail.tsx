"use client"
import { FRAME, HAIRLINE } from '@/lib/frame'

export default function AccessRail() {
  return (
    <>
      <aside className="rft-rightrail rft-desktop-frame" aria-hidden="true" style={{ background: '#050505' }} />
      <style dangerouslySetInnerHTML={{ __html: RAIL_CSS }} />
    </>
  )
}

const RAIL_CSS = `
.rft-rightrail{position:fixed;top:${FRAME.top + FRAME.subBar}px;bottom:${FRAME.bottom}px;right:0;width:${FRAME.right}px;z-index:110;border-left:1px solid ${HAIRLINE};}
.rft-desktop-frame{display:none;}
@media (min-width:${FRAME.desktopMin}px){.rft-rightrail.rft-desktop-frame{display:block;}}
`
