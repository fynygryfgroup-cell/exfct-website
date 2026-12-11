import Link from 'next/link'
import FutureOfRtfct from '@/components/marketing/FutureOfRtfct'

// Static Product page surface below the hero: a discovery index of the six
// canonical products. Pricing lives on /plans; this page is discovery only.
interface ProductEntry {
  name: string
  subtitle: string
  status?: string
  body: string
  href: string
}

const PRODUCTS: ProductEntry[] = [
  {
    name: 'rtfct',
    subtitle: 'Machine-Readable Artifact',
    body: 'The cryptographic proof format. Every AI interaction captured as a self-verifying record — it cannot be altered without invalidating the chain.',
    href: '/product/rtfct',
  },
  {
    name: 'VLT',
    subtitle: 'The Vault',
    body: 'Hash-chained, time-locked, and geographically distributed. Jurisdiction-aware retention. 1,095 days meets or exceeds most current AI-specific retention floors, and extends to 1,460 days where California’s 4-year AI hiring retention applies. Scales to HIPAA, SOX, and DORA windows where applicable.',
    href: '/product/vlt',
  },
  {
    name: 'Clearance',
    subtitle: 'Inference-Time Enforcement',
    status: 'Pre-Order',
    body: 'Evaluate every AI interaction at inference time. Bring Your Own Policy — custom rules in standard YAML/JSON, no vendor lock-in. Hosted edge gateway; integration is a base-URL change.',
    href: '/product/clearance',
  },
  {
    name: 'Boundary',
    subtitle: 'The Edge Protocol',
    status: 'Roadmap',
    body: 'The rtfct standard extended to every edge node. Mobile apps, IoT sensors, and autonomous systems generate rtfcts and file to VLT. Offline-first.',
    href: '/product/roadmap-2-boundary',
  },
  {
    name: 'White-Label',
    subtitle: 'Partner Distribution',
    body: 'Cooperative distribution. You sell RTFCT to your clients under your brand. We manage the process; the artifact never leaves our cryptographic perimeter.',
    href: '/product/white-label',
  },
]

export default function ProductSections() {
  return (
    <>
      {/* THE SUITE — discovery index */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-[#C9A227] text-sm font-light tracking-widest uppercase mb-4">
              The Suite
            </p>
            <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
              One standard. Capture, store, enforce.
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              rtfct is the machine-readable artifact. VLT is the vault that holds it. Clearance is
              inference-time enforcement. Boundary carries the standard to the edge, and Civitas
              Heart sits above legal compliance. White-Label puts it all under your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((p) => (
              <Link
                key={p.name}
                className={`border border-white/50 p-8 flex flex-col transition-colors duration-300 hover:border-[#C9A227]/50 ${
                  p.layers ? 'md:col-span-2' : ''
                }`}
              >
                <p className="text-[#C9A227] text-xs font-light tracking-[0.18em] uppercase mb-3">
                  {p.index} · {p.subtitle}
                </p>
                <h3 className="text-2xl font-light uppercase mb-4">{p.name}</h3>
                <p className="self-start mb-5 px-2 py-1 text-[10px] tracking-[0.14em] uppercase border border-white/500 text-[#C9A227]">
                  {p.status}
                </p>
                <p className="text-sm text-white/60 leading-relaxed">{p.body}</p>
                {p.layers && (
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 border border-white/50">
                    {p.layers.map((l) => (
                      <div key={l.name} className="p-5 border-b md:border-b-0 md:border-l first:md:border-l-0 border-white/50">
                        <p className="text-xs uppercase tracking-[0.14em] text-white mb-1">{l.name}</p>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#C9A227] mb-3">{l.tier}</p>
                        <p className="text-sm text-white/60 leading-relaxed">{l.body}</p>
                      </div>
                    ))}
                  </div>
                )}
                <p className="mt-6 text-xs text-white/50 leading-relaxed flex-grow">
                  <span className="uppercase tracking-[0.14em] text-white/70">Availability: </span>
                  {p.availability}
                </p>
                <Link
                  href={p.href}
                  className="group mt-8 inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#C9A227]"
                >
                  Explore {p.name}
                  <span className="opacity-50 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE STACK — interactive 4-layer switcher */}
      <section className="std-band">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <p className={EYEBROW}>The Stack</p>
            <h2 className={H2}>Four layers. One proof format.</h2>
          </div>
        </div>
      </section>

      {/* PARTNER DISTRIBUTION — replaces the legacy White-Label card */}
      <section className="std-band">
        <div className="max-w-4xl mx-auto border border-white/50 p-10 lg:p-14 text-center">
          <p className={EYEBROW}>Channel &amp; Ecosystem Distribution — Lift As We Climb</p>
          <h2 className="std-h2 mb-14">White-Label Partner Track</h2>
          <p className="text-base text-white/60 leading-relaxed mb-8">
            Consultancies, MSPs, and platforms embed EXFCT under their own brand and CNAME domain while CIVITAS GROUP LLC
            maintains independent cryptographic custody of the VLT ledger (Powered by EXFCT). Unlock full white-label portal
            provisioning and 20% wholesale margins with an approved Partner Agreement.
          </p>
          <Link href="/partners" className="prague-btn">
            <span className="a-btn-line" />
            Request Partner Schedule
            <span className="opacity-50">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* PLATFORM EVOLUTION — replaces the legacy 2026–2028 roadmap */}
      <section id="evolution" className="py-20 px-8 lg:px-20 scroll-mt-32">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <p className={EYEBROW}>Platform Evolution &amp; Statutory Coverage</p>
            <h2 className={H2}>Engineered for incoming enforcement waves.</h2>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-2 border border-white/50">
            {EVOLUTION.map((e, i) => (
              <div
                key={e.term}
                className={`p-8 border-white/50 ${i % 2 ? 'md:border-l' : ''} ${i > 0 ? 'border-t' : ''} ${i === 1 ? 'md:border-t-0' : ''}`}
              >
                <dt className="text-[13px] uppercase tracking-[0.12em] text-[#C9A227] mb-3">{e.term}</dt>
                <dd className="text-sm text-white/60 leading-relaxed">{e.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ProductCtaStrip showSuite={false} />
    </>
  )
}
