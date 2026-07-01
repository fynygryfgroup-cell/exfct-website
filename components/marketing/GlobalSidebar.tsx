"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronLeft,
  ChevronRight,
  Shield,
  Layers,
  BarChart3,
  Building2,
  FileText,
  BookOpen,
  Zap,
  Users,
  HelpCircle,
} from "lucide-react"

interface SidebarLink {
  label: string
  href: string
  icon: React.ReactNode
}

const sidebarLinks: SidebarLink[] = [
  { label: "Product", href: "/product", icon: <Layers size={18} strokeWidth={1.5} /> },
  { label: "Why RTFCT", href: "/why-rtfct", icon: <HelpCircle size={18} strokeWidth={1.5} /> },
  { label: "Compliance", href: "/compliance", icon: <Shield size={18} strokeWidth={1.5} /> },
  { label: "Verticals", href: "/verticals", icon: <Building2 size={18} strokeWidth={1.5} /> },
  { label: "Pricing", href: "/pricing", icon: <BarChart3 size={18} strokeWidth={1.5} /> },
  { label: "Resources", href: "/resources", icon: <BookOpen size={18} strokeWidth={1.5} /> },
  { label: "Interceptor", href: "/interceptor", icon: <Zap size={18} strokeWidth={1.5} /> },
  { label: "Vanguard", href: "/vanguard", icon: <Users size={18} strokeWidth={1.5} /> },
]

interface GlobalSidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function GlobalSidebar({ collapsed, onToggle }: GlobalSidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:block fixed top-header left-0 bottom-footer z-30 bg-prague-slate/20 border-r border-prague-slate/30 transition-all duration-300 ${
          collapsed ? "w-[60px]" : "w-[280px]"
        }`}
      >
        <div className="flex flex-col h-full pt-6">
          <button
            onClick={onToggle}
            className="self-end mr-3 mb-6 text-prague-bone/50 hover:text-prague-gold transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight size={16} strokeWidth={1.5} />
            ) : (
              <ChevronLeft size={16} strokeWidth={1.5} />
            )}
          </button>

          <nav className="flex-1 px-3">
            <ul className="space-y-1">
              {sidebarLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`flex items-center gap-3 px-3 py-2.5 transition-colors duration-200 ${
                        isActive
                          ? "text-prague-gold bg-prague-slate/20"
                          : "text-prague-bone/60 hover:text-prague-gold hover:bg-prague-slate/10"
                      }`}
                      title={collapsed ? link.label : undefined}
                    >
                      <span className="flex-shrink-0">{link.icon}</span>
                      {!collapsed && (
                        <span className="font-body text-[12px] font-light tracking-[0.06em] uppercase">
                          {link.label}
                        </span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mx-4 mb-4 h-[1px] bg-prague-slate/25" />
        </div>
      </aside>

      {/* Mobile: sidebar is triggered by hamburger in the header, not rendered here */}
    </>
  )
}
