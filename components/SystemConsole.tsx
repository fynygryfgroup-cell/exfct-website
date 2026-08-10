"use client"
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FRAME, HAIRLINE } from '@/lib/frame'

type ConsoleLeaf = { label: string; href: string }
type ConsoleNode = { label: string; children: ConsoleItem[] }
type ConsoleItem = ConsoleLeaf | ConsoleNode

// Main navigation areas - these will display horizontally
const TAB1: { title: string; groups: { label: string; items: ConsoleItem[] }[] } = {
  title: 'PRODUCT & TELEMETRY',
  groups: [
    {
      label: 'JURISDICTIONS',
      items: [
        { label: 'All Jurisdictions', href: '/jurisdictions' },
        { label: 'United States', href: '/jurisdictions/united-states' },
        { label: 'European Union', href: '/jurisdictions/european-union' },
        { label: 'United Kingdom', href: '/jurisdictions/united-kingdom' },
        { label: 'Global Patchwork', href: '/jurisdictions/global-patchwork' },
      ],
    },
    {
      label: 'PRODUCT',
      items: [
        { label: 'Vision', href: '/product' },
        { label: 'RTFCT', href: '/product/rtfct' },
        { label: 'VLT', href: '/product/vlt' },
        { label: 'Vanguard', href: '/vanguard' },
        { label: 'Founders Pass', href: '/founder-pass' },
        { label: 'White Label', href: '/product/white-label' },
        {
          label: 'Interceptor',
          children: [
            { label: 'Interceptor US', href: '/product/interceptor' },
            { label: 'Interceptor EU', href: '/eu-coverage' },
          ],
        },
        {
          label: 'Roadmap',
          children: [
            { label: 'Boundary Protocols', href: '/product/roadmap-2-boundary' },
            {
              label: 'Verticals',
              children: [
                { label: 'Healthcare', href: '/verticals/healthcare' },
                { label: 'Finance', href: '/verticals/finance' },
                { label: 'Legal', href: '/verticals/legal' },
                { label: 'Government', href: '/verticals/government' },
                { label: 'Enterprise', href: '/verticals' },
                { label: 'Education', href: '/verticals' },
                { label: 'Human Resources', href: '/verticals/hr' },
              ],
            },
          ],
        },
      ],
    },
    {
      label: 'RESOURCES',
      items: [
        { label: 'White Papers', href: '/resources/whitepapers' },
        { label: 'Industry', href: '/resources' },
        { label: 'Blog', href: '/resources/blog' },
        { label: 'Webinars', href: '/resources/webinars' },
      ],
    },
    {
      label: 'HOW TO',
      items: [
        { label: 'Zero-Contact', href: '/zero-contact' },
        { label: 'Onboarding', href: '/how-to/onboarding' },
        { label: 'Portal', href: '/how-to/portal' },
        { label: 'Integration Path', href: '/how-to/integration-path' },
        { label: 'Civitas GaaS vs SaaS', href: '/how-to/civitas-gaas-vs-saas' },
        { label: 'Provisioning', href: '/how-to/provisioning' },
      ],
    },
    {
      label: 'ROADMAP',
      items: [
        { label: 'Product Roadmap', href: '/roadmap' },
        { label: '2026 Milestones', href: '/roadmap/2026' },
        { label: '2027 Milestones', href: '/roadmap/2027' },
        { label: 'Past Milestones', href: '/roadmap/past-milestones' },
      ],
    },
  ],
}

const TAB2 = {
  title: 'LEGAL & GOVERNANCE',
  groups: [
    {
      label: 'LEGAL',
      items: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms & Conditions', href: '/terms' },
        { label: 'Cancellation Policy', href: '/cancellation' },
      ],
    },
    {
      label: 'AGREEMENTS',
      items: [
        { label: 'Master Services Agreement', href: '/msa' },
        { label: 'Service Level Agreement', href: '/sla' },
        { label: 'White Label Agreement', href: '/white-label' },
        { label: 'Partner Agreement', href: '/legal/partner-agreement' },
      ],
    },
    {
      label: 'GOVERNANCE',
      items: [
        { label: 'Cryptographic Warranty', href: '/safe-harbor' },
        { label: 'Data Privacy Guarantee', href: '/privacy' },
      ],
    },
  ],
}

const TAB3 = {
  title: 'EXPRESS',
  items: [
    { label: 'Download Proof Packs', href: '/evidence-docket' },
    { label: 'Interceptor Waitlist', href: '/interceptor' },
    { label: 'Verify Vault', href: '/product/vlt' },
    { label: 'Intelligence Archive', href: '/evidence-docket' },
  ],
}

const TABS = [TAB1, TAB2, TAB3]

function isNode(item: ConsoleItem): item is ConsoleNode {
  return 'children' in item && !('href' in item)
}

function Tree({
  items,
  level = 0,
  onNavigate,
}: {
  items: ConsoleItem[]
  level?: number
  onNavigate?: () => void
}) {
  return (
    <ul className="rft-console-list" style={{ paddingLeft: level ? 12 : 0 }}>
      {items.map((item) => {
        if (isNode(item)) {
          return (
            <li key={item.label} className="rft-console-nested">
              <span className="rft-console-nested-label">{item.label}</span>
              <Tree items={item.children} level={level + 1} onNavigate={onNavigate} />
            </li>
          )
        }
        return (
          <li key={item.href + item.label}>
            <Link href={item.href} className="rft-console-link" onClick={onNavigate}>
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function GroupColumn({ group }: { group: { label: string; items: ConsoleItem[] } }) {
  return (
    <div className="rft-console-group-column">
      <h4 className="rft-console-group-label">{group.label}</h4>
      <Tree items={group.items} />
    </div>
  )
}

function ItemColumn({ items }: { items: ConsoleItem[] }) {
  return (
    <div className="rft-console-group-column">
      <Tree items={items} />
    </div>
  )
}

export default function SystemConsole({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState(0)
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

  const active = TABS[activeTab]

  return (
    <div className="rft-console-scrim">
      <div ref={panelRef} className="rft-console" style={{ background: '#050505' }}>
        <div className="rft-console-head">
          <span className="rft-console-title">SYSTEM CONSOLE</span>
          <button type="button" aria-label="Close console" onClick={onClose} className="rft-console-close">
            Close
          </button>
        </div>

        <div className="rft-console-tabs" role="tablist" aria-label="System console tabs">
          {TABS.map((tab, i) => (
            <button
              key={tab.title}
              type="button"
              role="tab"
              aria-selected={i === activeTab}
              data-active={i === activeTab || undefined}
              onClick={() => setActiveTab(i)}
              className="rft-console-tab"
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* HORIZONTAL LAYOUT: Main areas spread horizontally, subpages vertical below */}
        <div className="rft-console-body" role="tabpanel" aria-label={active.title}>
          {'groups' in active ? (
            <div className="rft-console-grid">
              {active.groups.map((g) => (
                <GroupColumn key={g.label} group={g} />
              ))}
            </div>
          ) : (
            <div className="rft-console-grid">
              <ItemColumn items={active.items} />
            </div>
          )}
        </div>

        {/* PLANS button in bottom bar */}
        <div className="rft-console-foot">
          <a href="/plans" className="rft-plans-button">
            PLANS
          </a>
          <span className="rft-console-copyright">
            
9 2026 FYNYGRYF GROUP LLC. All Rights Reserved.
          </span>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: CONSOLE_CSS }} />
    </div>
  )
}

const CONSOLE_CSS = `
.rft-console-scrim{position:fixed;inset:0;z-index:140;background:rgba(0,0,0,0.7);}
/* Position on LEFT side, tied to System Console button, expanded width */
.rft-console{position:fixed;top:${FRAME.top + FRAME.subBar}px;left:${FRAME.left}px;bottom:${FRAME.bottom}px;width:min(600px,100vw - ${FRAME.left * 2}px);border:1px solid ${HAIRLINE};display:flex;flex-direction:column;overflow:hidden;background:#050505;}
.rft-console-head{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid ${HAIRLINE};}
.rft-console-title{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:12px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;}
.rft-console-close{background:transparent;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:#FFFFFF;transition:color 200ms ease-in-out;}
.rft-console-close:hover,.rft-console-close:focus-visible{color:#C9A227;outline:none;}
.rft-console-tabs{flex:0 0 auto;display:flex;border-bottom:1px solid ${HAIRLINE};}
.rft-console-tab{flex:1 1 0;min-width:0;background:transparent;border:0;border-right:1px solid ${HAIRLINE};cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#FFFFFF;padding:14px 8px;transition:color 200ms ease-in-out,background-color 200ms ease-in-out;}
.rft-console-tab:last-child{border-right:0;}
.rft-console-tab:hover,.rft-console-tab:focus-visible{color:#CC5500;outline:none;}
.rft-console-tab[data-active]{color:#050505;background:#C9A227;}

/* HORIZONTAL GRID: Main areas spread horizontally, double-stack for Product & Telemetry */
.rft-console-body{flex:1 1 auto;overflow-y:auto;padding:20px;}
.rft-console-grid{display:flex;gap:24px;flex-wrap:wrap;}

/* Group columns - each main area */
.rft-console-group-column{flex:1;min-width:180px;}
.rft-console-group-label{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;text-transform:uppercase;letter-spacing:0.14em;color:#C9A227;margin-bottom:8px;}

/* List styling */
.rft-console-list{list-style:none;margin:0;padding:0;}
.rft-console-list li{margin:0;}
.rft-console-link{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.1em;color:#FFFFFF;text-decoration:none;padding:8px 0;transition:color 200ms ease-in-out;}
.rft-console-link:hover,.rft-console-link:focus-visible{color:#CC5500;outline:none;}

/* Nested items - subpages */
.rft-console-nested{margin-bottom:10px;}
.rft-console-nested-label{display:block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;color:rgba(255,255,255,0.6);margin-bottom:6px;}

/* PLANS button in bottom bar - white with orange background */
.rft-console-foot{flex:0 0 auto;padding:14px 20px;border-top:1px solid ${HAIRLINE};display:flex;align-items:center;justify-content:space-between;}
.rft-plans-button{background:#CC5500;color:#FFFFFF;border:0;cursor:pointer;font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;font-weight:400;text-transform:uppercase;letter-spacing:0.12em;padding:10px 20px;transition:background-color 200ms ease-in-out;text-decoration:none;}
.rft-plans-button:hover,.rft-plans-button:focus-visible{background:#C9A227;outline:none;}
.rft-console-copyright{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.08em;color:rgba(255,255,255,0.5);}

/* Responsive */
@media (max-width:1024px) {
  .rft-console{width:min(420px,100vw);left:0;right:0;}
  .rft-console-grid{flex-wrap:wrap;}
  .rft-console-group-column{flex:1 1 100%;}
}
`
