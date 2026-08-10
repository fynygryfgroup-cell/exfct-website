"use client"
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

interface ChromeBarsProps {
  /** Legacy prop — no longer used. Tier 1 remains wordmark-only. */
  onWordmarkTap?: () => void
  /** Legacy prop — no longer used. */
  onMenuTap?: () => void
}

export default function ChromeBars({ onWordmarkTap, onMenuTap }: ChromeBarsProps) {
  void onWordmarkTap
  void onMenuTap

  return (
    <>
      {/* TOP BAR — Tier 1: RTFCT wordmark only, sacred and uncluttered. */}
      <header className="rft-topbar" style={{ background: '#050505' }}>
        <Link href="/" aria-label="RTFCT home" className="rft-topbar-mark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/slides/RFT-wordmark-white.svg" alt="RTFCT" className="rft-rtfct-svg" />
        </Link>
      </header>

      {/* BOTTOM BAR — CIVITAS wordmark on left, copyright on right (raised above bar) */}
      <footer className="rft-bottombar" style={{ background: '#050505' }}>
        <div className="rft-bottombar-left">
          <a href="https://civitasllc.com" aria-label="CIVITAS" target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/slides/CIV-wordmark-white.svg" alt="CIVITAS" className="rft-civitas-svg" />
          </a>
        </div>
        <div className="rft-bottombar-right">
          {/* PLANS button - white with orange background */}
          <a href="/plans" className="rft-bottombar-plans">
            PLANS
          </a>
          <span className="rft-copyright">
            © 2026 FYNYGRYF GROUP LLC. All Rights Reserved.
          </span>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: BARS_CSS }} />
    </>
  )
}

const BARS_CSS = `
.rft-topbar{position:fixed;top:0;left:0;right:0;height:${FRAME.top}px;z-index:120;display:flex;align-items:center;justify-content:flex-start;padding:0 16px 0 12px;border-bottom:1px solid ${HAIRLINE};transition:opacity 500ms ease-in-out;}
.rft-bottombar{position:fixed;bottom:0;left:0;right:0;height:${FRAME.bottom}px;z-index:120;display:flex;align-items:center;justify-content:space-between;padding:0 20px 0 12px;border-top:1px solid ${HAIRLINE};transition:opacity 500ms ease-in-out;}
.rft-bottombar-left{display:flex;align-items:flex-end;}
.rft-bottombar-right{display:flex;align-items:center;gap:20px;}
.rft-subbar-wrap,.rft-leftrail,.rft-rightrail{transition:opacity 500ms ease-in-out;}
body.rft-hero-intro .rft-topbar,body.rft-hero-intro .rft-bottombar,body.rft-hero-intro .rft-subbar-wrap,body.rft-hero-intro .rft-leftrail,body.rft-hero-intro .rft-rightrail{opacity:0;pointer-events:none;}
.rft-topbar-mark{display:inline-flex;align-items:center;align-self:flex-start;background:transparent;border:0;padding:0;cursor:pointer;}
.rft-rtfct-svg{height:0.65in;width:auto;display:block;}
.rft-civitas-svg{height:0.85in;max-height:100%;width:auto;max-width:60vw;object-fit:contain;display:block;}

/* PLANS button in bottom bar */
.rft-bottombar-plans{background:#CC5500;color:#FFFFFF;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;padding:10px 20px;transition:background-color 200ms ease-in-out;text-decoration:none;}
.rft-bottombar-plans:hover,.rft-bottombar-plans:focus-visible{background:#C9A227;outline:none;}

/* Copyright - raised above bottom bar to sit on right frame element */
.rft-copyright{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.08em;color:rgba(255,255,255,0.5);writing-mode:vertical-rl;text-orientation:mixed;position:relative;top:calc(-${FRAME.bottom}px - 135px);}

@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-bottombar{height:${FRAME.bottomMobile}px;padding-right:12px;}
  .rft-rtfct-svg{height:48px;}
  .rft-civitas-svg{height:0.85in;max-width:50vw;}
  .rft-copyright{font-size:7px;writing-mode:horizontal-tb;text-orientation:initial;top:0;}
  .rft-bottombar-right{gap:10px;}
  .rft-bottombar-plans{padding:8px 16px;font-size:10px;}
}
`
