"use client"
import { useEffect, useState } from 'react'
import JurisdictionsHero from './JurisdictionsHero'
import { FRAME } from '@/lib/frame'

// §3 — the seamless "torn photograph" hand-off from the slider's final slide to
// the Jurisdictions page.
//
// The destination hero is rendered into two vertical panels, each cloning the
// FULL hero but clipped to its 50vw half (left inner left:0; right inner
// left:-50vw) so together they read as one whole page. On mount:
//   1. Panel entry (0.8s) — left panel rises from below, right panel drops from
//      above, both fading in; they meet at center.
//   2. Clip release / merge (0.5s, 0.2s delay) — the center divider fades out.
// On completion the parent navigates to the real /jurisdictions page (where the
// left/right frames then emerge). The overlay is inset to the reserved Prague
// rails and both sub-nav bars (132px top, 100/156px bottom) and sits below the bars' z-index, so the
// universal chrome stays visible and unmoved throughout the hand-off — the
// panels animate within the same viewport the slider occupied, with no jump.
// Mobile stacks the panels vertically instead.
export default function JurisdictionsHandoff({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'enter' | 'merge'>('enter')

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onComplete()
      return
    }
    const toMerge = window.setTimeout(() => setPhase('merge'), 800)
    const done = window.setTimeout(onComplete, 800 + 200 + 500)
    return () => {
      window.clearTimeout(toMerge)
      window.clearTimeout(done)
    }
  }, [onComplete])

  return (
    <div className="rft-ho" data-phase={phase} aria-hidden="true">
      <div className="rft-ho-panel rft-ho-left">
        <div className="rft-ho-clone">
          <JurisdictionsHero />
        </div>
      </div>
      <div className="rft-ho-panel rft-ho-right">
        <div className="rft-ho-clone">
          <JurisdictionsHero />
        </div>
      </div>
      <div className="rft-ho-divider" />

      <style dangerouslySetInnerHTML={{ __html: HANDOFF_CSS }} />
    </div>
  )
}

const HANDOFF_CSS = `
.rft-ho{position:fixed;top:${FRAME.top + FRAME.subBar}px;bottom:${FRAME.bottomMobile + FRAME.subBar}px;left:0;right:0;z-index:110;background:#050505;overflow:hidden;}
@media (min-width:${FRAME.desktopMin}px){.rft-ho{bottom:${FRAME.bottom + FRAME.subBar}px;}}
.rft-ho-panel{position:absolute;top:0;bottom:0;overflow:hidden;opacity:1;}
.rft-ho-left{left:0;width:50vw;}
.rft-ho-right{right:0;width:50vw;}
.rft-ho-clone{position:absolute;top:0;bottom:0;width:100vw;}
.rft-ho-left .rft-ho-clone{left:0;}
.rft-ho-right .rft-ho-clone{left:-50vw;}
.rft-ho[data-phase="enter"] .rft-ho-left{animation:hoLeftIn 800ms cubic-bezier(0.25,0.1,0.25,1) both;}
.rft-ho[data-phase="enter"] .rft-ho-right{animation:hoRightIn 800ms cubic-bezier(0.25,0.1,0.25,1) both;}
@keyframes hoLeftIn{from{opacity:0;transform:translateY(100%);}to{opacity:1;transform:translateY(0);}}
@keyframes hoRightIn{from{opacity:0;transform:translateY(-100%);}to{opacity:1;transform:translateY(0);}}
.rft-ho-divider{position:absolute;top:0;bottom:0;left:50%;width:1px;background:rgba(201,162,39,0.4);z-index:10;opacity:1;transition:opacity 500ms ease 200ms;}
.rft-ho[data-phase="merge"] .rft-ho-divider{opacity:0;}
@media (max-width:767px){
  .rft-ho-panel{width:100vw;height:50%;bottom:auto;}
  .rft-ho-left{top:0;}
  .rft-ho-right{top:auto;bottom:0;}
  .rft-ho-left .rft-ho-clone,.rft-ho-right .rft-ho-clone{left:0;width:100vw;}
  .rft-ho-right .rft-ho-clone{top:-100%;}
  .rft-ho-divider{display:none;}
}
@media (prefers-reduced-motion:reduce){
  .rft-ho[data-phase="enter"] .rft-ho-left,.rft-ho[data-phase="enter"] .rft-ho-right{animation:none;}
}
`
