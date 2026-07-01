"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import GlobalSidebar from "@/components/marketing/GlobalSidebar"
import "./globals.css"

const navLinks = [
  { label: "Records", href: "/product" },
  { label: "Interceptor", href: "/interceptor" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Vanguard", href: "/vanguard" },
  { label: "Pricing", href: "/pricing" },
  { label: "Verticals", href: "/verticals" },
  { label: "Why RTFCT", href: "/why-rtfct" },
  { label: "Compliance", href: "/compliance" },
]

const mobileNavLinks = [
  ...navLinks,
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
]

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-header z-50 bg-prague-obsidian border-b border-prague-slate/30">
        <div className="h-full max-w-[1440px] mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <span className="font-display text-[28px] font-normal text-prague-bone tracking-tight">
              RTFCT
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-body text-[13px] font-light tracking-[0.08em] uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-prague-gold"
                      : "text-prague-bone/70 hover:text-prague-gold"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-prague-bone hover:text-prague-gold transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Nav */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-prague-obsidian flex flex-col items-center justify-center md:hidden">
          <nav className="flex flex-col items-center gap-8">
            {mobileNavLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-body text-[18px] font-light tracking-[0.12em] uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-prague-gold"
                      : "text-prague-bone/70 hover:text-prague-gold"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </>
  )
}

function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 h-footer z-50 bg-prague-obsidian border-t border-prague-slate/30">
      <div className="h-full max-w-[1440px] mx-auto px-6 flex items-center justify-between">
        <span className="font-meta text-[10px] uppercase tracking-[0.15em] text-prague-bone/50">
          RTFCT {new Date().getFullYear()} Civitas LLC. All rights reserved.
        </span>
        <span className="font-meta text-[10px] uppercase tracking-[0.15em] text-prague-bone/50">
          Structural AI Compliance Infrastructure
        </span>
      </div>
    </footer>
  )
}

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-prague-obsidian text-prague-bone">
      <Header />
      <GlobalSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <main className={`pt-header pb-footer min-h-screen transition-all duration-300 ${sidebarCollapsed ? "md:pl-[60px]" : "md:pl-[280px]"}`}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
