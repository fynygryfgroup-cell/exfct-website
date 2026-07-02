"use client"

import { useState } from "react"
import GlobalSidebar from "@/components/marketing/GlobalSidebar"
import "./globals.css"

function TopFrame() {
  return (
    <div className="fixed top-0 left-0 right-0 h-top-frame z-50 bg-prague-obsidian">
      <div className="h-full px-8 flex items-center">
        <img
          src="/assets/slides/RFT-wordmark-white.svg"
          alt="RTFCT"
          className="h-[72px] w-auto"
        />
      </div>
    </div>
  )
}

function BottomFrame() {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-bottom-frame z-50 bg-prague-obsidian">
      <div className="h-full px-8 flex items-center">
        <img
          src="/assets/slides/CIV-wordmark-white.svg"
          alt="CIVITAS"
          className="h-[96px] w-auto"
        />
      </div>
    </div>
  )
}

function RightFrame() {
  return (
    <div className="hidden md:block fixed top-top-frame right-0 bottom-bottom-frame w-right-frame z-40 bg-prague-obsidian">
      <div className="h-full flex items-center justify-center">
        <div className="w-[1px] h-full bg-prague-slate/20" />
      </div>
    </div>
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
      <TopFrame />
      <GlobalSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <RightFrame />
      <main className="pt-top-frame pb-bottom-frame md:pl-left-frame md:pr-right-frame min-h-screen transition-all duration-300">
        {children}
      </main>
      <BottomFrame />
    </div>
  )
}
