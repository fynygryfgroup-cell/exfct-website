"use client"
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import Link from 'next/link'

interface AccessRailProps {
  className?: string
  style?: CSSProperties
}

interface Utility {
  label: string
  /** Drawer content: a heading, a short blurb, and a link to the full page. */
  title: string
  body: string
  href?: string
  linkLabel?: string
}

// Right-frame utility buttons (RTFCT audit). Each opens a 300px drawer that
// slides in from the right without covering the page; the drawer carries a
// concise summary plus a link to the full surface where one exists.
const UTILITIES: Utility[] = [
  {
    label: 'LOGIN',
    title: 'Sovereign Access',
    body: 'Licensed operators sign in to the RTFCT control plane to manage vaults, policy waves, and evidentiary exports.',
    href: '/login',
    linkLabel: 'Go to login',
  },
  {
    label: 'TERMS',
    title: 'Terms of Service',
    body: 'The master terms governing use of the RTFCT platform, licensing tiers, and evidentiary guarantees.',
    href: '/terms',
    linkLabel: 'Read full Terms',
  },
  {
    label: 'PRIVACY',
    title: 'Privacy Policy',
    body: 'How RTFCT collects, processes, and retains data — and the constitutional minimums that bind that handling.',
    href: '/privacy',
    linkLabel: 'Read full Privacy Policy',
  },
  {
    label: 'CANCELLATION',
    title: 'Cancellation Policy',
    body: 'Terms for winding down coverage, evidentiary continuity, and the 1,095-day retention floor after cancellation.',
    href: '/cancellation',
    linkLabel: 'Read full Cancellation Policy',
  },
  {
    label: '©2026 CIVITAS LLC',
    title: 'CIVITAS LLC',
    body: 'RTFCT is operated by CIVITAS LLC. All evidentiary infrastructure and court-ready artifacts are produced under CIVITAS sovereign governance. © 2026 CIVITAS LLC.',
  },
]

// Sovereign Access Rail — the fixed right frame. Text-only utility buttons on a
// #090909 field; clicking one opens the drawer.
export default function AccessRail({ className = '', style }: AccessRailProps) {
  const [open, setOpen] = useState<string | null>(null)
  const active = UTILITIES.find((u) => u.label === open) ?? null

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div
        className={`fixed top-0 right-0 bottom-0 w-[72px] z-[100] hidden lg:flex flex-col items-center justify-center gap-[18px] ${className}`}
        style={{ background: '#090909', borderLeft: '1px solid rgba(230,206,126,0.2)', ...style }}
      >
        {UTILITIES.map((u) => (
          <button
            key={u.label}
            type="button"
            onClick={() => setOpen((cur) => (cur === u.label ? null : u.label))}
            aria-expanded={open === u.label}
            aria-label={u.label}
            className="rft-util-button"
            data-active={open === u.label || undefined}
          >
            {u.label}
          </button>
        ))}
      </div>

      {/* Drawer — 300px, slides from the right, page stays visible behind it. */}
      <div
        className="fixed top-0 right-0 bottom-0 z-[101] hidden lg:block transition-transform duration-300 ease-out"
        style={{
          width: '300px',
          transform: active ? 'translateX(0)' : 'translateX(100%)',
          background: '#090909',
          borderLeft: '1px solid rgba(230,206,126,0.35)',
          boxShadow: active ? '-16px 0 40px rgba(0,0,0,0.5)' : 'none',
        }}
        aria-hidden={!active}
      >
        {active && (
          <div className="flex h-full flex-col px-[28px] pt-[36px] pb-[28px]">
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close drawer"
              className="self-end mb-6 font-montserrat text-[12px] uppercase tracking-[0.12em] text-[#e6ce7e] hover:text-[#cc5500] transition-colors"
            >
              Close ✕
            </button>
            <h2 className="font-montserrat text-[20px] font-normal uppercase tracking-[0.08em] text-[#FFFFFF] mb-4">
              {active.title}
            </h2>
            <p className="font-montserrat text-[14px] font-light leading-relaxed text-[#FFFFFF]/80 mb-8">
              {active.body}
            </p>
            {active.href && (
              <Link
                href={active.href}
                onClick={() => setOpen(null)}
                className="font-montserrat text-[13px] uppercase tracking-[0.12em] text-[#e6ce7e] hover:text-[#cc5500] transition-colors"
              >
                {active.linkLabel ?? 'Open'} &rarr;
              </Link>
            )}
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: RAIL_CSS }} />
    </>
  )
}

// Vertical text buttons: Premium Gold on #090909, Burnt Orange on hover/active.
// Montserrat, ALL CAPS, 14px, weight 400.
const RAIL_CSS = `
.rft-util-button{background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:14px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#e6ce7e;writing-mode:vertical-rl;line-height:1;padding:4px 0;transition:color 200ms ease-in-out;text-align:center;}
.rft-util-button:hover,.rft-util-button:focus-visible,.rft-util-button[data-active]{color:#cc5500;outline:none;}
`
