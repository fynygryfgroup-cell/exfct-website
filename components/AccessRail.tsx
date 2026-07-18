"use client"
import { useEffect } from 'react'
import Link from 'next/link'
import { LegalArticle, createLegalPrimitives } from './legal/LegalDoc'
import { TermsOfServiceSections } from './legal/documents/terms-of-service-sections'
import { PrivacyPolicySections } from './legal/documents/privacy-policy-sections'
import { CancellationPolicySections } from './legal/documents/cancellation-policy-sections'

// Right-frame utilities (RTFCT audit): exactly five text-only word-buttons,
// vertical for symmetry with the left strip. Words only, never icons.
//   LOGIN         — sign-in panel in a 400px slide-out.
//   TERMS         — full Terms of Service pulled into a 400px slide-out.
//   PRIVACY       — full Privacy Policy pulled into a 400px slide-out.
//   CANCELLATION  — full Cancellation Policy pulled into a 400px slide-out.
//   ©2026 CIVITAS LLC — static text (a mini-panel), never a slide-out.
// MSA/SLA are intentionally NOT here (they live under HOW TO as PDF downloads).

type PanelKind = 'login' | 'legal' | 'copyright'

interface Utility {
  label: string
  kind: PanelKind
}

const UTILITIES: Utility[] = [
  { label: 'LOGIN', kind: 'login' },
  { label: 'TERMS', kind: 'legal' },
  { label: 'PRIVACY', kind: 'legal' },
  { label: 'CANCELLATION', kind: 'legal' },
  { label: '©2026 CIVITAS LLC', kind: 'copyright' },
]

const COPYRIGHT_LINE =
  '©2026 CIVITAS LLC. All rights reserved. RTFCT is a trademark of Civitas LLC.'

function LoginPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="rft-panel-body">
      <p className="font-montserrat text-[13px] uppercase tracking-[0.2em] text-[#e6ce7e] mb-6">
        Sovereign Access
      </p>
      <h2 className="font-montserrat text-[22px] font-normal uppercase tracking-[0.06em] text-[#FFFFFF] mb-6 leading-tight">
        Sign in
      </h2>
      <p className="font-montserrat text-[14px] font-light leading-relaxed text-[#FFFFFF]/75 mb-8">
        Single sign-on to the RTFCT control plane is provisioned for licensed operators and
        members of the Vanguard Cohort. Enter your sovereign portal credentials to manage vaults,
        policy waves, and evidentiary exports.
      </p>
      <Link
        href="/login"
        onClick={onClose}
        className="block w-full text-center font-montserrat text-[13px] uppercase tracking-[0.15em] text-[#050505] mb-4 py-4"
        style={{ background: '#e6ce7e' }}
      >
        Continue to sign in &rarr;
      </Link>
      <Link
        href="/vanguard"
        onClick={onClose}
        className="block w-full text-center font-montserrat text-[13px] uppercase tracking-[0.15em] text-[#e6ce7e] py-4 border"
        style={{ borderColor: 'rgba(230,206,126,0.5)' }}
      >
        Apply for Vanguard
      </Link>
    </div>
  )
}

function LegalPanel({ label }: { label: string }) {
  const primitives = createLegalPrimitives('May 15, 2026')
  return (
    <div className="rft-panel-body rft-legal-scope">
      <LegalArticle>
        {label === 'TERMS' && <TermsOfServiceSections primitives={primitives} />}
        {label === 'PRIVACY' && <PrivacyPolicySections primitives={primitives} />}
        {label === 'CANCELLATION' && <CancellationPolicySections primitives={primitives} />}
      </LegalArticle>
    </div>
  )
}

function CopyrightPanel() {
  return (
    <div className="rft-panel-body">
      <p className="font-montserrat text-[13px] font-light leading-relaxed text-[#FFFFFF]/80">
        {COPYRIGHT_LINE}
      </p>
    </div>
  )
}

function PanelContent({ util, onClose }: { util: Utility; onClose: () => void }) {
  if (util.kind === 'login') return <LoginPanel onClose={onClose} />
  if (util.kind === 'copyright') return <CopyrightPanel />
  return <LegalPanel label={util.label} />
}

interface AccessRailProps {
  /** Mobile full-screen overlay controls (desktop ignores these). */
  mobileOpen?: boolean
  onMobileClose?: () => void
  /** Which utility drawer is open (lifted so the dim overlay can be shared). */
  open: string | null
  setOpen: (label: string | null) => void
}

export default function AccessRail({ mobileOpen = false, onMobileClose, open, setOpen }: AccessRailProps) {
  const active = UTILITIES.find((u) => u.label === open) ?? null
  const isCopyright = active?.kind === 'copyright'

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  return (
    <>
      {/* DESKTOP: 50px vertical strip. */}
      <div className="rft-rightstrip rft-desktop-frame" style={{ background: '#050505' }}>
        {UTILITIES.map((u) => (
          <button
            key={u.label}
            type="button"
            onClick={() => setOpen(open === u.label ? null : u.label)}
            aria-expanded={open === u.label}
            aria-label={u.label}
            className="rft-util-button"
            data-active={open === u.label || undefined}
          >
            {u.label}
          </button>
        ))}
      </div>

      {/* DESKTOP: dim overlay — page stays visible behind it, dimmed. */}
      <div
        className="rft-dim rft-desktop-frame"
        data-open={(active && !isCopyright) || undefined}
        onClick={() => setOpen(null)}
        aria-hidden={!active || isCopyright}
      />

      {/* DESKTOP: 400px slide-out drawer (©2026 uses a 100px mini-panel). */}
      <div
        className="rft-rightdrawer rft-desktop-frame"
        data-open={active ? true : undefined}
        style={{
          width: isCopyright ? '260px' : '400px',
          transform: active ? 'translateX(0)' : 'translateX(calc(100% + 50px))',
          background: active ? '#050505' : 'transparent',
        }}
        aria-hidden={!active}
      >
        {active && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-[28px] pt-[28px] pb-4">
              <span className="rft-drawer-title">{active.label}</span>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close drawer" className="rft-drawer-close">
                Close ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-[28px] pb-[28px]">
              <PanelContent util={active} onClose={() => setOpen(null)} />
            </div>
          </div>
        )}
      </div>

      {/* MOBILE: full-screen overlay. Legal panels become scrollable sections
          in the same overlay — no nested panels. */}
      <div
        className="rft-right-mobile-overlay"
        data-open={mobileOpen || undefined}
        style={{ background: '#050505' }}
        aria-hidden={!mobileOpen}
      >
        {mobileOpen && (
        <>
        <div className="rft-mobile-overlay-head">
          <span className="rft-drawer-title">Utilities</span>
          <button type="button" onClick={onMobileClose} aria-label="Close menu" className="rft-drawer-close">
            Close ✕
          </button>
        </div>
        <div className="rft-legal-scope">
          <LoginPanel onClose={onMobileClose ?? (() => {})} />
          <hr className="my-8" style={{ borderColor: 'rgba(230,206,126,0.15)' }} />
          <section className="mb-10">
            <h3 className="rft-drawer-title mb-4">Terms of Service</h3>
            <LegalArticle>
              <TermsOfServiceSections primitives={createLegalPrimitives('May 15, 2026')} />
            </LegalArticle>
          </section>
          <section className="mb-10">
            <h3 className="rft-drawer-title mb-4">Privacy Policy</h3>
            <LegalArticle>
              <PrivacyPolicySections primitives={createLegalPrimitives('May 15, 2026')} />
            </LegalArticle>
          </section>
          <section className="mb-10">
            <h3 className="rft-drawer-title mb-4">Cancellation Policy</h3>
            <LegalArticle>
              <CancellationPolicySections primitives={createLegalPrimitives('May 15, 2026')} />
            </LegalArticle>
          </section>
          <p className="font-montserrat text-[13px] font-light leading-relaxed text-[#FFFFFF]/80">
            {COPYRIGHT_LINE}
          </p>
        </div>
        </>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: RAIL_CSS }} />
    </>
  )
}

const RAIL_CSS = `
.rft-rightstrip{position:fixed;top:96px;bottom:120px;right:0;width:50px;z-index:110;flex-direction:column;border-left:1px solid rgba(230,206,126,0.2);animation:rftFrameRight 600ms cubic-bezier(0.4,0,0.2,1) 400ms both;}
@media (min-width:1024px){.rft-rightstrip.rft-desktop-frame{display:flex;}}
@keyframes rftFrameRight{from{opacity:0;transform:translateX(50px);}to{opacity:1;transform:translateX(0);}}
@media (prefers-reduced-motion:reduce){.rft-rightstrip{animation:none;}}
.rft-util-button{flex:1 1 0;width:100%;background:transparent;border:0;border-bottom:1px solid rgba(230,206,126,0.12);cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#e6ce7e;writing-mode:vertical-rl;line-height:1;transition:color 200ms ease-in-out;display:flex;align-items:center;justify-content:center;text-align:center;}
.rft-util-button:last-child{border-bottom:0;}
.rft-util-button:hover,.rft-util-button:focus-visible,.rft-util-button[data-active]{color:#cc5500;outline:none;}
.rft-dim{position:fixed;inset:0;z-index:112;background:rgba(0,0,0,0.7);opacity:0;visibility:hidden;transition:opacity 300ms ease-out,visibility 300ms ease-out;}
.rft-dim[data-open]{opacity:1;visibility:visible;}
.rft-rightdrawer{position:fixed;top:96px;bottom:120px;right:50px;z-index:113;transition:transform 300ms ease-out;pointer-events:none;}
.rft-rightdrawer[data-open]{pointer-events:auto;border-left:1px solid rgba(230,206,126,0.25);box-shadow:-16px 0 40px rgba(0,0,0,0.5);}
.rft-panel-body{padding-top:8px;}
.rft-legal-scope :is(h1,h2,h3,h4,p,li,td,th,a,span,strong,em){color:#FFFFFF;}
.rft-legal-scope a{color:#e6ce7e;}
.rft-right-mobile-overlay{position:fixed;inset:96px 0 64px 0;z-index:130;overflow-y:auto;padding:24px 24px 48px;transform:translateX(100%);transition:transform 300ms ease-out;visibility:hidden;}
.rft-right-mobile-overlay[data-open]{transform:translateX(0);visibility:visible;}
@media (min-width:1024px){.rft-right-mobile-overlay{display:none;}}
`
