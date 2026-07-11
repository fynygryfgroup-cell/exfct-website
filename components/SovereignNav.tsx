"use client"
import type { CSSProperties } from 'react'
import Link from 'next/link'
import {
  ChevronDown,
  PanelLeftClose, PanelLeftOpen,
  LayoutGrid, Boxes, Vault, ShieldAlert, Layers, Scale, HeartPulse,
  Landmark, Building2, Globe, Map, Users, BookOpen, Eye, Tag, Gavel,
  Mail, LogIn, PlayCircle,
  type LucideIcon,
} from 'lucide-react'

// Bronze Hierarchy (RFT-143) — no Slate text on nav links.
// Bronze Gold (#c4a35a) = default link, applied via Tailwind arbitrary classes.
export const PREMIUM_GOLD = '#e6ce7e'  // hover / active / LIVE
export const DEEP_BRONZE = '#a0906a'   // headers + non-live links

interface NavChild {
  label: string
  href: string
  Icon: LucideIcon
  nonLive?: boolean
}

export interface NavEntry {
  label: string
  href: string
  Icon: LucideIcon
  dot?: boolean
  badge?: { label: string; live: boolean }
  nonLive?: boolean
  children?: NavChild[]
}

interface NavBlock {
  header: string
  entries: NavEntry[]
}

export const NAV_BLOCKS: NavBlock[] = [
  {
    header: 'Core Infrastructure',
    entries: [
      { label: 'Platform', href: '/product', Icon: LayoutGrid },
      { label: 'Architecture', href: '/architecture', Icon: Boxes },
      { label: 'Sovereign Vault', href: '/sub-vault', Icon: Vault, dot: true },
      { label: 'Interceptor Core', href: '/interceptor', Icon: ShieldAlert, nonLive: true, badge: { label: 'PRE-ORDER', live: false } },
    ],
  },
  {
    header: 'Vertical Enforcement',
    entries: [
      {
        label: 'Verticals', href: '/verticals', Icon: Layers,
        children: [
          { label: 'Legal', href: '/verticals/legal', Icon: Scale, nonLive: true },
          { label: 'Healthcare', href: '/verticals/healthcare', Icon: HeartPulse, nonLive: true },
          { label: 'Finance', href: '/verticals/finance', Icon: Landmark, nonLive: true },
          { label: 'Government', href: '/verticals/government', Icon: Building2, nonLive: true },
          { label: 'EU Standard', href: '/eu-coverage', Icon: Globe },
        ],
      },
    ],
  },
  {
    header: 'Ecosystem & Intel',
    entries: [
      { label: 'Roadmap', href: '/roadmap', Icon: Map },
      { label: 'Vanguard', href: '/vanguard', Icon: Users },
      { label: 'Resources', href: '/resources', Icon: BookOpen },
      { label: 'Providence', href: '/providence', Icon: Eye, nonLive: true },
    ],
  },
  {
    header: 'Governance & Access',
    entries: [
      { label: 'Pricing', href: '/pricing', Icon: Tag },
      {
        label: 'Legal', href: '/privacy', Icon: Gavel,
        children: [
          { label: 'Privacy', href: '/privacy', Icon: Gavel },
          { label: 'Terms', href: '/terms', Icon: Gavel },
          { label: 'MSA', href: '/msa', Icon: Gavel },
          { label: 'Cancellation', href: '/cancellation', Icon: Gavel },
          { label: 'Safe Harbor', href: '/safe-harbor', Icon: Gavel },
        ],
      },
      { label: 'Contact', href: '/contact', Icon: Mail },
      { label: 'Login', href: '/login', Icon: LogIn },
      { label: 'Demo', href: '/demo', Icon: PlayCircle },
    ],
  },
]

export const isChildActive = (entry: NavEntry, pathname: string) =>
  entry.children?.some((c) => c.href === pathname) ?? false

// Groups whose children contain the active route should start expanded.
export const initialOpenGroups = (pathname: string) =>
  NAV_BLOCKS.flatMap((b) => b.entries)
    .filter((e) => e.children && (e.href === pathname || isChildActive(e, pathname)))
    .map((e) => e.label)

export const linkColorClass = (active: boolean, nonLive?: boolean) =>
  active
    ? 'text-[#e6ce7e]'
    : nonLive
      ? 'text-[#a0906a] hover:text-[#e6ce7e]'
      : 'text-[#c4a35a] hover:text-[#e6ce7e]'

export function StatusBadge({ label, live }: { label: string; live: boolean }) {
  return (
    <span
      className="ml-2 inline-flex items-center border px-[5px] py-[1px] text-[9px] uppercase leading-none"
      style={{
        fontWeight: 500,
        letterSpacing: '0.1em',
        borderColor: live ? PREMIUM_GOLD : DEEP_BRONZE,
        color: live ? PREMIUM_GOLD : DEEP_BRONZE,
      }}
    >
      {label}
    </span>
  )
}

interface SovereignNavProps {
  activePath: string
  collapsed: boolean
  openGroups: string[]
  onToggleCollapse: () => void
  onToggleGroup: (label: string) => void
  className?: string
  style?: CSSProperties
}

// Institutional tiered left rail (RFT-144). Controlled: the caller owns the
// collapsed/openGroups state so it can size adjacent content and, during the
// homepage quiet conversion (RFT-145), slide the rail in via `style`.
export default function SovereignNav({
  activePath,
  collapsed,
  openGroups,
  onToggleCollapse,
  onToggleGroup,
  className = '',
  style,
}: SovereignNavProps) {
  return (
    <div
      className={`fixed top-[96px] left-0 bottom-[120px] z-[99] hidden lg:block transition-[width] duration-300 ${collapsed ? 'w-[72px]' : 'w-[280px]'} ${className}`}
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderRight: '1px solid rgba(255, 255, 255, 0.2)',
        ...style,
      }}
    >
      {/* Collapse toggle */}
      <div className={`flex ${collapsed ? 'justify-center' : 'justify-end pr-[16px]'} pt-[16px]`}>
        <button
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
          title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
          className="text-[#a0906a] hover:text-[#e6ce7e] transition-colors duration-200"
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      <nav className="h-[calc(100%-52px)] overflow-y-auto overflow-x-hidden pb-[24px]">
        {NAV_BLOCKS.map((block, bi) => (
          <div key={block.header} className={bi === 0 ? 'mt-[8px]' : 'mt-[24px]'}>
            {/* Block header (hidden when collapsed) */}
            {!collapsed ? (
              <p
                className="pl-[32px] pr-[16px] mb-[12px] text-[11px] uppercase"
                style={{ color: DEEP_BRONZE, fontWeight: 300, letterSpacing: '0.12em' }}
              >
                {block.header}
              </p>
            ) : (
              bi > 0 && <div className="mx-auto mb-[12px] w-[24px] h-[1px]" style={{ background: 'rgba(160,144,106,0.3)' }} />
            )}

            <ul>
              {block.entries.map((entry) => {
                const active = activePath === entry.href
                const childActive = isChildActive(entry, activePath)
                const open = openGroups.includes(entry.label)
                const { Icon } = entry

                // Accordion group (has children)
                if (entry.children) {
                  return (
                    <li key={entry.label} className="relative">
                      {collapsed ? (
                        <Link
                          href={entry.href}
                          title={entry.label}
                          className={`relative flex items-center justify-center h-[40px] transition-colors duration-200 ${linkColorClass(active || childActive)}`}
                        >
                          <Icon size={18} strokeWidth={1.5} />
                          {(active || childActive) && (
                            <span className="absolute left-0 top-0 bottom-0 w-[1px]" style={{ background: PREMIUM_GOLD }} aria-hidden="true" />
                          )}
                        </Link>
                      ) : (
                        <>
                          <button
                            onClick={() => onToggleGroup(entry.label)}
                            aria-expanded={open}
                            className={`relative w-full flex items-center gap-[10px] py-[7px] pl-[32px] pr-[16px] text-[13px] transition-colors duration-200 ${linkColorClass(active || childActive)}`}
                            style={{ fontWeight: 400, letterSpacing: '0.04em' }}
                          >
                            <Icon size={15} strokeWidth={1.5} />
                            <span className="flex-1 text-left">{entry.label}</span>
                            <ChevronDown size={13} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                            {(active || childActive) && (
                              <span className="absolute left-0 top-0 bottom-0 w-[1px]" style={{ background: PREMIUM_GOLD }} aria-hidden="true" />
                            )}
                          </button>
                          {open && (
                            <ul>
                              {entry.children.map((child) => {
                                const cActive = activePath === child.href
                                return (
                                  <li key={child.label} className="relative">
                                    <Link
                                      href={child.href}
                                      className={`relative block py-[6px] pl-[58px] pr-[16px] text-[12px] transition-colors duration-200 ${linkColorClass(cActive, child.nonLive)}`}
                                      style={{ fontWeight: 300, letterSpacing: '0.04em' }}
                                    >
                                      {child.label}
                                    </Link>
                                    {cActive && (
                                      <span className="absolute left-0 top-0 bottom-0 w-[1px]" style={{ background: PREMIUM_GOLD }} aria-hidden="true" />
                                    )}
                                  </li>
                                )
                              })}
                            </ul>
                          )}
                        </>
                      )}
                    </li>
                  )
                }

                // Leaf entry
                return (
                  <li key={entry.label} className="relative">
                    <Link
                      href={entry.href}
                      title={collapsed ? entry.label : undefined}
                      className={`relative flex items-center transition-colors duration-200 ${linkColorClass(active, entry.nonLive)} ${collapsed ? 'justify-center h-[40px]' : 'gap-[10px] py-[7px] pl-[32px] pr-[16px] text-[13px]'}`}
                      style={collapsed ? undefined : { fontWeight: 400, letterSpacing: '0.04em' }}
                    >
                      <span className="relative flex items-center">
                        <Icon size={collapsed ? 18 : 15} strokeWidth={1.5} />
                        {collapsed && entry.dot && (
                          <span
                            className="absolute rounded-full"
                            style={{ width: 6, height: 6, background: PREMIUM_GOLD, top: -2, right: -3 }}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      {!collapsed && <span className="flex-1">{entry.label}</span>}
                      {!collapsed && entry.dot && (
                        <span className="inline-block rounded-full" style={{ width: 6, height: 6, background: PREMIUM_GOLD }} aria-hidden="true" />
                      )}
                      {!collapsed && entry.badge && <StatusBadge label={entry.badge.label} live={entry.badge.live} />}
                      {active && (
                        <span className="absolute left-0 top-0 bottom-0 w-[1px]" style={{ background: PREMIUM_GOLD }} aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}
