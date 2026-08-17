"use client"
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

type ConsoleLink = { label: string; href: string }
type ConsoleSection = { label: string; links: ConsoleLink[] }
type ConsoleArea = { title: string; sections: ConsoleSection[] }

// Horizontal main areas, each holding vertical subpage columns.
const AREAS: ConsoleArea[] = [
  {
    title: 'PRODUCT',
    sections: [
      {
        label: 'PLATFORM',
        links: [
          { label: 'Vision', href: '/product' },
          { label: 'RTFCT', href: '/product/rtfct' },
          { label: 'VLT', href: '/product/vlt' },
          { label: 'White Label', href: '/product/white-label' },
          { label: 'Architecture', href: '/architecture' },
        ],
      },
      {
        label: 'ROADMAP',
        links: [
          { label: 'Roadmap', href: '/roadmap' },
          { label: 'Interceptor US', href: '/product/interceptor' },
          { label: 'Interceptor EU', href: '/eu-coverage' },
          { label: 'Boundary Protocols', href: '/product/roadmap-2-boundary' },
        ],
      },
    ],
  },
  {
    title: 'JURISDICTIONS',
    sections: [
      {
        label: 'REGIMES',
        links: [
          { label: 'All Jurisdictions', href: '/jurisdictions' },
          { label: 'United States', href: '/jurisdictions/united-states' },
          { label: 'European Union', href: '/jurisdictions/european-union' },
          { label: 'United Kingdom', href: '/jurisdictions/united-kingdom' },
          { label: 'Global Patchwork', href: '/jurisdictions/global-patchwork' },
        ],
      },
      {
        label: 'TELEMETRY',
        links: [
          { label: 'Exposure Calculator', href: '/exposure' },
          { label: 'Regulatory Feed', href: '/coverage' },
          { label: 'EU Coverage', href: '/eu-coverage' },
          { label: 'Evidence Docket', href: '/evidence-docket' },
        ],
      },
    ],
  },
  {
    title: 'RESOURCES',
    sections: [
      {
        label: 'ARCHIVE',
        links: [
          { label: 'White Papers', href: '/resources/whitepapers' },
          { label: 'Industry', href: '/resources' },
          { label: 'Blog', href: '/resources/blog' },
          { label: 'Webinars', href: '/resources/webinars' },
        ],
      },
      {
        label: 'VERTICALS',
        links: [
          { label: 'All Verticals', href: '/verticals' },
          { label: 'Healthcare', href: '/verticals/healthcare' },
          { label: 'Finance', href: '/verticals/finance' },
          { label: 'Legal', href: '/verticals/legal' },
          { label: 'Government', href: '/verticals/government' },
          { label: 'Human Resources', href: '/verticals/hr' },
        ],
      },
    ],
  },
  {
    title: 'HOW TO',
    sections: [
      {
        label: 'GUIDES',
        links: [
          { label: 'Zero-Contact', href: '/zero-contact' },
          { label: 'Onboarding', href: '/how-to/onboarding' },
          { label: 'Portal', href: '/how-to/portal' },
          { label: 'Integration Path', href: '/how-to/integration-path' },
          { label: 'Civitas GaaS vs SaaS', href: '/how-to/civitas-gaas-vs-saas' },
          { label: 'Provisioning', href: '/how-to/provisioning' },
        ],
      },
      {
        label: 'EXPRESS',
        links: [
          { label: 'Download Proof Packs', href: '/evidence-docket' },
          { label: 'Interceptor Waitlist', href: '/interceptor' },
          { label: 'Verify Vault', href: '/product/vlt' },
        ],
      },
    ],
  },
  {
    title: 'PLANS',
    sections: [
      {
        label: 'ENGAGE',
        links: [
          { label: 'Plans', href: '/plans' },
          { label: 'Commit', href: '/commit' },
          { label: 'Founder Pass', href: '/founder-pass' },
          { label: 'Vanguard', href: '/vanguard' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
  },
  {
    title: 'LEGAL',
    sections: [
      {
        label: 'POLICIES',
        links: [
          { label: 'Privacy', href: '/privacy' },
          { label: 'Terms & Conditions', href: '/terms' },
          { label: 'Cancellation Policy', href: '/cancellation' },
        ],
      },
      {
        label: 'GOVERNANCE',
        links: [
          { label: 'Cryptographic Warranty', href: '/safe-harbor' },
          { label: 'White Label Agreement', href: '/white-label' },
        ],
      },
    ],
  },
]

export default function SystemConsole({ onClose }: { onClose: () => void }) {
  const [activeArea, setActiveArea] = useState(0)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const onDown = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) onClose()
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [onClose])

  const active = AREAS[activeArea]

  return (
    <div className="rft-console-scrim">
      <div ref={panelRef} className="rft-console" style={{ background: '#050505' }}>
        <div className="rft-console-head">
          <span className="rft-console-title">SYSTEM CONSOLE</span>
          <button type="button" aria-label="Close console" onClick={onClose} className="rft-console-close">
            Close ✕
          </button>
        </div>

        <div className="rft-console-tabs" role="tablist" aria-label="System console areas">
          {AREAS.map((area, i) => (
            <button
              key={area.title}
              type="button"
              role="tab"
              aria-selected={i === activeArea}
              data-active={i === activeArea || undefined}
              onClick={() => setActiveArea(i)}
              className="rft-console-tab"
            >
              {area.title}
            </button>
          ))}
        </div>

        <div className="rft-console-body" role="tabpanel" aria-label={active.title}>
          {active.sections.map((section) => (
            <div key={section.label} className="rft-console-section">
              <span className="rft-console-section-label">{section.label}</span>
              <ul className="rft-console-list">
                {section.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="rft-console-link" onClick={onClose}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rft-console-foot">
          <span className="rft-console-copyright">
            © 2026 Anthony Leavitt & FYNYGRYF GROUP, LLC. All Rights Reserved.
          </span>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: CONSOLE_CSS }} />
    </div>
  )
}

const CONSOLE_CSS = `
.rft-console-scrim{position:fixed;inset:0;z-index:140;background:rgba(0,0,0,0.7);}
.rft-console{position:fixed;top:${FRAME.top}px;left:0;bottom:${FRAME.bottom}px;width:min(800px,100vw);border-right:1px solid ${HAIRLINE};display:flex;flex-direction:column;overflow:hidden;}
.rft-console-head{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;padding:18px 24px;border-bottom:1px solid ${HAIRLINE};}
.rft-console-title{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:12px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;}
.rft-console-close{background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;transition:color 200ms ease-in-out;}
.rft-console-close:hover,.rft-console-close:focus-visible{color:#C9A227;outline:none;}
.rft-console-tabs{flex:0 0 auto;display:flex;border-bottom:1px solid ${HAIRLINE};}
.rft-console-tab{flex:1 1 0;min-width:0;background:transparent;border:0;border-right:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#FFFFFF;padding:14px 8px;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-console-tab:last-child{border-right:0;}
.rft-console-tab:hover,.rft-console-tab:focus-visible{color:#CC5500;outline:none;}
.rft-console-tab[data-active]{color:#050505;background:#C9A227;}
.rft-console-body{flex:1 1 auto;overflow-y:auto;display:flex;flex-wrap:wrap;gap:0 40px;align-content:flex-start;padding:24px;}
.rft-console-section{flex:1 1 240px;min-width:200px;margin-bottom:24px;}
.rft-console-section-label{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#C9A227;margin-bottom:8px;}
.rft-console-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;}
.rft-console-list li{margin:0;}
.rft-console-link{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#FFFFFF;text-decoration:none;padding:8px 0;transition:color 200ms ease-in-out;}
.rft-console-link:hover,.rft-console-link:focus-visible{color:#CC5500;outline:none;}
.rft-console-foot{flex:0 0 auto;padding:14px 24px;border-top:1px solid ${HAIRLINE};}
.rft-console-copyright{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.08em;color:rgba(255,255,255,0.5);}
@media (max-width:${FRAME.desktopMin - 1}px){
  .rft-console{top:${FRAME.top + FRAME.subBar}px;bottom:${FRAME.bottomMobile}px;}
  .rft-console-tabs{flex-wrap:wrap;}
  .rft-console-tab{flex:1 1 33%;border-bottom:1px solid ${HAIRLINE};}
}
`
