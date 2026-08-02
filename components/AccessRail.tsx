"use client"
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'
import { LS_TENANT_ID } from '@/lib/plans'

// Right-frame utilities (72px rail): six text-only word-buttons, vertical for
// symmetry with the left index. Every entry navigates to a real page — there
// are no slide-out drawers. SUPPORT is the single exception: it opens a
// lightweight email popup.
//
//   ACCOUNT      — portal login (shows the tenant ID once provisioned).
//   WHAT'S NEW   — /changelog
//   SUPPORT      — email popup
//   TERMS        — /terms
//   PRIVACY      — /privacy
//   CANCELLATION — /cancellation

export const SUPPORT_EMAIL = 'info@rtfct.io'

interface Utility {
  label: string
  href?: string
}

const UTILITIES: Utility[] = [
  { label: 'PRICING', href: '/plans' },
  { label: 'ACCOUNT', href: '/login' },
  { label: "WHAT'S NEW", href: '/changelog' },
  { label: 'SUPPORT' },
  { label: 'TERMS', href: '/terms' },
  { label: 'PRIVACY', href: '/privacy' },
  { label: 'CANCELLATION', href: '/cancellation' },
]

function SupportPopup({ onClose }: { onClose: () => void }) {
  return (
    <div className="rft-support-scrim" onClick={onClose}>
      <div
        className="rft-support-popup"
        role="dialog"
        aria-modal="true"
        aria-label="Support"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="rft-drawer-title">Support</span>
          <button type="button" onClick={onClose} aria-label="Close support" className="rft-drawer-close">
            Close ✕
          </button>
        </div>
        <p className="font-montserrat text-[13px] font-light leading-relaxed text-white/75 mb-6">
          Licensed operators and prospective licensees can reach the RTFCT desk directly. We
          respond to substantive enquiries within one business day.
        </p>
        <a
          href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('RTFCT — Support')}`}
          className="rft-support-mail"
        >
          {SUPPORT_EMAIL}
        </a>
      </div>
    </div>
  )
}

interface AccessRailProps {
  /** Mobile full-screen overlay controls (desktop ignores these). */
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export default function AccessRail({ mobileOpen = false, onMobileClose }: AccessRailProps) {
  const [supportOpen, setSupportOpen] = useState(false)
  const [tenantId, setTenantId] = useState<string | null>(null)

  // The portal writes the provisioned tenant ID on sign-in; surface it beside
  // ACCOUNT so an authenticated operator can see which vault they are in.
  useEffect(() => {
    try {
      setTenantId(window.localStorage.getItem(LS_TENANT_ID))
    } catch {
      /* localStorage unavailable */
    }
  }, [])

  useEffect(() => {
    if (!supportOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSupportOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [supportOpen])

  const labelFor = (u: Utility) =>
    u.label === 'ACCOUNT' && tenantId ? `ACCOUNT · ${tenantId}` : u.label

  const entries = (onNavigate?: () => void) =>
    UTILITIES.map((u) =>
      u.href ? (
        <Link key={u.label} href={u.href} className="rft-util-button" aria-label={u.label} onClick={onNavigate}>
          {labelFor(u)}
        </Link>
      ) : (
        <button
          key={u.label}
          type="button"
          className="rft-util-button"
          aria-label={u.label}
          aria-haspopup="dialog"
          onClick={() => {
            onNavigate?.()
            setSupportOpen(true)
          }}
        >
          {u.label}
        </button>
      )
    )

  return (
    <>
      {/* DESKTOP: 72px vertical rail. */}
      <div className="rft-rightrail rft-desktop-frame" style={{ background: '#050505' }}>
        {entries()}
      </div>

      {/* MOBILE: full-screen overlay listing the same utilities. */}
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
            <div className="rft-util-mobile-list">{entries(onMobileClose)}</div>
          </>
        )}
      </div>

      {supportOpen && <SupportPopup onClose={() => setSupportOpen(false)} />}

      <style dangerouslySetInnerHTML={{ __html: RAIL_CSS }} />
    </>
  )
}

const RAIL_CSS = `
.rft-rightrail{position:fixed;top:${FRAME.top}px;bottom:${FRAME.bottom}px;right:0;width:${FRAME.right}px;z-index:110;border-left:1px solid ${HAIRLINE};}
@media (min-width:${FRAME.desktopMin}px){.rft-rightrail.rft-desktop-frame{display:flex;flex-direction:column;}}
.rft-util-button{flex:0 0 auto;height:calc(100% / ${FRAME.railSlots});min-height:0;width:100%;background:transparent;border:0;border-bottom:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;text-decoration:none;writing-mode:vertical-rl;white-space:nowrap;line-height:1;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;display:flex;align-items:center;justify-content:center;text-align:center;}
.rft-util-button:last-child{border-bottom:0;}
.rft-util-button:hover,.rft-util-button:focus-visible{color:#CC5500;outline:none;}
.rft-support-scrim{position:fixed;inset:0;z-index:140;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;padding:24px;}
.rft-support-popup{width:100%;max-width:420px;background:#0A0A1A;border:1px solid ${HAIRLINE};padding:28px;}
.rft-support-mail{display:block;text-align:center;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:#050505;background:#C9A227;padding:14px;text-decoration:none;}
.rft-support-mail:hover,.rft-support-mail:focus-visible{background:#CC5500;color:#FFFFFF;outline:none;}
.rft-right-mobile-overlay{position:fixed;inset:${FRAME.top}px 0 ${FRAME.bottomMobile}px 0;z-index:130;overflow-y:auto;padding:24px 0 48px;transform:translateX(100%);transition:transform 300ms ease-out;visibility:hidden;}
.rft-right-mobile-overlay[data-open]{transform:translateX(0);visibility:visible;}
.rft-util-mobile-list{display:flex;flex-direction:column;}
.rft-util-mobile-list .rft-util-button{writing-mode:horizontal-tb;justify-content:flex-start;padding:18px 20px;}
@media (min-width:${FRAME.desktopMin}px){.rft-right-mobile-overlay{display:none;}}
`
