import "./globals.css"

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-[96px] max-h-[96px] overflow-hidden z-50 bg-prague-obsidian border-b border-prague-slate/30">
      <div className="h-full flex items-center pl-6">
        <img
          src="/assets/slides/RFT-wordmark-white.svg"
          alt="RTFCT"
          className="h-[72px] max-h-[72px] w-auto"
        />
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 h-[120px] max-h-[120px] overflow-hidden z-50 bg-prague-obsidian border-t border-prague-slate/30">
      <div className="h-full flex items-center pl-6">
        <img
          src="/assets/slides/CIV-wordmark-white.svg"
          alt="CIVITAS"
          className="h-[96px] max-h-[96px] w-auto"
        />
      </div>
    </footer>
  )
}

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-prague-obsidian text-prague-bone">
      <Header />
      <main className="pt-header pb-footer min-h-screen">
        {children}
      </main>
      <Footer />
    </div>
  )
}
