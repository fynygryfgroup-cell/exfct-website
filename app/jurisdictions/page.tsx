import Link from 'next/link';

const JURISDICTIONS = [
  {
    region: 'united-states',
    name: 'UNITED STATES',
    description: 'Wave 2: State-level chaos with no federal preemption. 2026 is the most active year for AI laws in history.',
    cta: 'EXPLORE US LAWS',
    href: '/jurisdictions/united-states',
  },
  {
    region: 'european-union',
    name: 'EUROPEAN UNION',
    description: 'The EU AI Act: Global standard-setter with phased implementation through 2027.',
    cta: 'EXPLORE EU AI ACT',
    href: '/jurisdictions/european-union',
  },
  {
    region: 'united-kingdom',
    name: 'UNITED KINGDOM',
    description: 'A multi-regulator approach with sector-specific enforcement (ICO, FCA, CMA).',
    cta: 'EXPLORE UK REGULATIONS',
    href: '/jurisdictions/united-kingdom',
  },
  {
    region: 'global-patchwork',
    name: 'GLOBAL PATCHWORK',
    description: 'Navigating municipal, state, national, and multilateral AI laws.',
    cta: 'EXPLORE GLOBAL LANDSCAPE',
    href: '/jurisdictions/global-patchwork',
  },
];

export default function JurisdictionsPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      {/* Hero Section */}
      <section className="px-8 lg:px-20 pt-32 pb-24 text-center">
        <p className="text-[#C9A227] text-sm font-light tracking-[0.2em] uppercase mb-4">
          The Global Patchwork
        </p>
        <h1 className="uppercase font-light text-[clamp(2rem,4vw,3.5rem)] leading-tight mb-8">
          Six Jurisdictional Regimes
        </h1>
        <p className="text-lg text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed">
          EU AI Act. US federal rules. Fifty state laws. No two are the same — and none of them wait.
          This is the regulatory landscape, and how RTFCT unifies compliance across it.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/exposure" className="prague-btn">
            <span className="a-btn-line" />
            CALCULATE RISK
          </Link>
          <Link href="/coverage" className="prague-btn-bone">
            <span className="a-btn-line" />
            REGULATORY FEED
          </Link>
        </div>
      </section>

      {/* Jurisdiction Cards */}
      <section className="px-8 lg:px-20 pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {JURISDICTIONS.map((j) => (
            <Link
              key={j.region}
              href={j.href}
              className="border border-white/10 p-8 flex flex-col hover:border-[#C9A227] transition-colors"
            >
              <h3 className="text-xl font-light uppercase mb-4 leading-tight">{j.name}</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-6">{j.description}</p>
              <p className="text-xs text-[#C9A227] tracking-[0.06em] uppercase mt-auto">
                {j.cta} →
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}