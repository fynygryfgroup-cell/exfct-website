"use client"
import Link from 'next/link'

interface ChromeBarsProps {
  /** Mobile only: tapping the RTFCT wordmark opens the left-frame overlay. */
  onWordmarkTap?: () => void
  /** Mobile only: the MENU button opens the right-frame overlay. */
  onMenuTap?: () => void
  /** COMMIT throttle appears only on static pages, not the opening slider. */
  showCommit?: boolean
}

// Universal top/bottom chrome bars.
//
// Present on EVERY surface — the opening slider and every static page — so the
// chrome reads identically everywhere. Both bars are solid Bar Black (#050505),
// fixed, and never animate. Words only, never icons.
//
//   Top bar    — 96px tall, top:0.   RTFCT wordmark SVG, 72px tall, white,
//                left edge aligned to the left-nav column axis.
//   Bottom bar — 120px tall, bottom:0. CIVITAS wordmark SVG, max 96px tall,
//                white, same left alignment.
//
// Mobile: top bar stays 96px (RTFCT 48px) with a MENU text button; bottom bar
// collapses to 64px (CIVITAS 48px). Tapping the RTFCT wordmark opens the left
// overlay; MENU opens the right overlay.
export default function ChromeBars({ onWordmarkTap, onMenuTap, showCommit = true }: ChromeBarsProps) {
  return (
    <>
      {/* TOP BAR */}
      <header className="rft-topbar" style={{ background: '#050505' }}>
        {/* Desktop: wordmark links home. */}
        <Link href="/" aria-label="RTFCT home" className="rft-topbar-mark rft-desktop-only">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/slides/RFT-wordmark-white.svg" alt="RTFCT" className="rft-rtfct-svg" />
        </Link>
        {/* Mobile: tapping the wordmark opens the left overlay. */}
        <button
          type="button"
          aria-label="Open navigation"
          onClick={onWordmarkTap}
          className="rft-topbar-mark rft-mobile-only"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/slides/RFT-wordmark-white.svg" alt="RTFCT" className="rft-rtfct-svg" />
        </button>
        {/* Desktop: COMMIT commercial throttle → /plans. Static pages only. */}
        {showCommit && (
          <Link href="/plans" className="rft-commit-button rft-desktop-only">
            Commit
          </Link>
        )}
        {/* Mobile: MENU opens the right overlay. */}
        <button type="button" onClick={onMenuTap} className="rft-menu-button rft-mobile-only">
          Menu
        </button>
      </header>

      {/* BOTTOM BAR */}
      <footer className="rft-bottombar" style={{ background: '#050505' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/slides/CIV-wordmark-white.svg" alt="CIVITAS" className="rft-civitas-svg" />
      </footer>

      <style dangerouslySetInnerHTML={{ __html: BARS_CSS }} />
    </>
  )
}

// Left inset shared with the 50px nav strip so the wordmarks align to its axis.
const BARS_CSS = `
.rft-topbar{position:fixed;top:0;left:0;right:0;height:96px;z-index:120;display:flex;align-items:center;justify-content:space-between;padding:0 16px 0 12px;transition:opacity 500ms ease-in-out;}
.rft-bottombar{position:fixed;bottom:0;left:0;right:0;height:120px;z-index:120;display:flex;align-items:center;padding:0 12px;transition:opacity 500ms ease-in-out;}
/* The bars are hidden ONLY while the RTFCT intro animation (Preloader) holds
   the screen. They fade in as the intro lifts away, so the Prague frame is
   locked in behind the SplitSlider and stays fixed through every surface. */
body.rft-hero-intro .rft-topbar,body.rft-hero-intro .rft-bottombar{opacity:0;pointer-events:none;}
.rft-topbar-mark{display:inline-flex;align-items:center;align-self:flex-start;background:transparent;border:0;padding:0;cursor:pointer;}
.rft-rtfct-svg{height:72px;width:auto;display:block;}
.rft-civitas-svg{height:96px;max-height:100%;width:auto;max-width:70vw;object-fit:contain;display:block;align-self:flex-end;}
.rft-menu-button{background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:12px;font-weight:400;text-transform:uppercase;letter-spacing:0.05em;color:#C9A227;padding:8px 16px;}
.rft-menu-button:hover,.rft-menu-button:focus-visible{color:#CC5500;outline:none;}
/* COMMIT button: gold fill, sharp corners, 16px from right edge, centered. */
.rft-commit-button{position:absolute;right:16px;top:50%;transform:translateY(-50%);background:#C9A227;color:#050505;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:13px;font-weight:400;text-transform:uppercase;letter-spacing:0.05em;border-radius:0;padding:12px 24px;text-decoration:none;transition:background-color 200ms ease,color 200ms ease;}
.rft-commit-button:hover,.rft-commit-button:focus-visible{background:#CC5500;color:#FFFFFF;outline:none;}
@media (max-width:1023px){.rft-commit-button{font-size:12px;padding:8px 16px;}}
.rft-desktop-only{display:none;}
.rft-mobile-only{display:inline-flex;}
@media (min-width:1024px){
  .rft-desktop-only{display:inline-flex;}
  .rft-mobile-only{display:none;}
}
@media (max-width:1023px){
  .rft-bottombar{height:64px;}
  .rft-rtfct-svg{height:48px;}
  .rft-civitas-svg{height:48px;}
}
`
