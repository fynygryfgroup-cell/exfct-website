"use client"
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

// RFT — Sovereign split-slider hero (RFT-158).
//
// Nine narrative slides: SIDECAR (the lead), the four VLT vertical layers, the
// three ecosystem-intelligence slides, and INTERCEPTOR (future-state) which
// dissolves to /product.
//
// Architecture (per the approved Jul 15 plan + Jul 16 copy override):
//   - Absolute containment: every slide is position:absolute inset-0 inside a
//     relative overflow-hidden 100svh container. Only the active slide is
//     opacity:1 — so even with JavaScript disabled the slides overlay rather
//     than stacking, and only slide 1 is visible. This is the fix for the
//     "vertical stack" production defect.
//   - Opacity crossfade ONLY. No scroll-hijacking, no parallax, no translate
//     animation. The hero is a normal 100svh section; the page scrolls past it
//     naturally. Slides advance via the dots and the PRODUCT / BYPASS buttons.
//   - One fixed counter (01/09), nine dots, then PRODUCT and BYPASS buttons.
//   - Slide 9 (INTERCEPTOR) dissolves to /product.
//
// Typography: Montserrat only, ALL CAPS headers, font-weight 300, no bold.
// Palette (style-audit locked): Void #050505, Hairline #1A1A1A, Gold #C9A227,
// Burnt Orange #CC5500, Lime #8AFF00 (pagination only), White #FFFFFF.
//
// Imagery is AI-generated raster served from /assets/slides/slide-NN.webp. Each
// slot has a palette-only gradient fallback so the hero renders on-brand even
// before an image is dropped in (or if one fails to load).

interface Slide {
  id: number
  eyebrow: string
  headline: string
  sub: string
  body: string
  image: string
  imageAlt: string
}

const SLIDES: Slide[] = [
  {
    id: 1,
    eyebrow: 'SIDECAR',
    headline: 'STRUCTURAL COMPLIANCE INFRASTRUCTURE',
    sub: 'The RTFCT container. Not a policy. Not a checklist. An architecture.',
    body: 'When transparency is legally mandated, a corporate policy is a suggestion that failed. SIDECAR enforces the highest common denominator across all jurisdictions, producing a court-ready cryptographic record from the artifact through the VLT. Compliance is not a document. It is an architecture.',
    image: '/assets/slides/slide-01.webp',
    imageAlt: 'Abstract structural lattice emerging from a dark field.',
  },
  {
    id: 2,
    eyebrow: 'VLT — FINANCE',
    headline: 'FINANCIAL VERTICAL LAYER',
    sub: 'GLBA. SOX. SEC. DORA. One cryptographic shield.',
    body: 'One Colorado violation costs $20,000. One hundred cost $2,000,000. The Finance VLT enforces 1,095-day hash-chained retention across all financial regulatory frameworks. Evidence is not archived. It is structurally preserved. The record proves the artifact existed. The artifact proves the record is true. The VLT proves neither was altered.',
    image: '/assets/slides/slide-02.webp',
    imageAlt: 'Layered cryptographic strata over a dark field.',
  },
  {
    id: 3,
    eyebrow: 'VLT — HEALTHCARE',
    headline: 'HEALTHCARE VERTICAL LAYER',
    sub: 'HIPAA. FDA. State biometric laws. No waiver. No workaround.',
    body: 'PHI exposure is not a breach notification exercise. It is a criminal liability threshold. The Healthcare VLT maintains immutable audit trails for every AI inference, every model update, every data access. Court-ready. Not court-hoped. The shift from documentation to prevention.',
    image: '/assets/slides/slide-03.webp',
    imageAlt: 'Immutable audit-trail structure rendered in gold on void.',
  },
  {
    id: 4,
    eyebrow: 'VLT — LEGAL',
    headline: 'LEGAL VERTICAL LAYER',
    sub: 'eDiscovery. FRCP 37(e). Privilege. AI competence. Subpoena.',
    body: 'The ABA is updating model rules for AI competence. The DOJ is subpoenaing training data. A New York firm was sanctioned $1,000,000 for missing AI logs. The Legal VLT ensures your evidence exists before the demand arrives. In court, history is evidence. Its absence is liability.',
    image: '/assets/slides/slide-04.webp',
    imageAlt: 'Interlocking evidentiary chain over a dark field.',
  },
  {
    id: 5,
    eyebrow: 'VLT — GOVERNMENT',
    headline: 'GOVERNMENT VERTICAL LAYER',
    sub: 'FedRAMP. State biometric statutes. Federal AI mandates. Procurement exclusion.',
    body: 'Government procurement now requires proof of structural compliance, not attestation. The Government VLT produces the cryptographic record that satisfies FedRAMP evidence requirements and state biometric retention laws simultaneously. Without it, you are not non-compliant. You are un-biddable.',
    image: '/assets/slides/slide-05.webp',
    imageAlt: 'Institutional architecture forming from ordered fragments.',
  },
  {
    id: 6,
    eyebrow: 'THE PROBLEM',
    headline: 'THE PROBLEM',
    sub: 'Aspirational governance is over. Enforcement is here.',
    body: '2026 is the year of consequences. Colorado SB 24-205. California AB 2013. Texas TRAIGA. The EU AI Act. The FTC is suing for unfair AI practices. The SEC is demanding explainability. Compliance is no longer a marketing differentiator. It is a liability threshold. Companies without structural architecture will be excluded from procurement, fined into insolvency, or litigated into irrelevance.',
    image: '/assets/slides/slide-06.webp',
    imageAlt: 'A widening network of connected nodes on a dark field.',
  },
  {
    id: 7,
    eyebrow: 'REGULATORY THEATRE',
    headline: 'REGULATORY THEATRE',
    sub: 'Ambiguity is a feature, not a bug. Gridlock is the strategy.',
    body: 'Federal agencies are paralyzed by lobbying. States are writing incompatible statutes. The EU is diluting enforcement while expanding scope. This is not a patchwork to navigate. It is a liability trap to neutralize. Only a cryptographic substrate can bridge the global divide. The patchwork is their weapon. The monolith is ours.',
    image: '/assets/slides/slide-07.webp',
    imageAlt: 'A monolithic structure resolving from scattered pieces.',
  },
  {
    id: 8,
    eyebrow: 'COST OF INACTION',
    headline: 'COST OF INACTION',
    sub: 'Compliance is not a cost center. It is a balance-sheet asset.',
    body: 'A single GLBA violation: $100,000. A single GDPR violation: EUR 20,000,000. The hidden costs are reputation damage, lost contracts, class-action litigation, and staff churn. The Cost of Inaction is not theoretical. It is arithmetic. Calculate your exposure before your competitor calculates it for you.',
    image: '/assets/slides/slide-08.webp',
    imageAlt: 'A vault structure under strain against a dark field.',
  },
  {
    id: 9,
    eyebrow: 'INTERCEPTOR',
    headline: 'INTERCEPTOR',
    sub: 'FUTURE STATE. NOT AVAILABLE. NOT THE REASON TO ENGAGE TODAY.',
    body: 'Real-time inference-time enforcement. Coming 2027. The reason to engage today is SIDECAR. The reason to sleep tonight is the VLT. INTERCEPTOR is the future of the same four-layer pipeline. It does not exist yet.',
    image: '/assets/slides/slide-09.webp',
    imageAlt: 'Illuminated architectural clarity emerging from light.',
  },
]

const PRODUCT_HREF = '/product'
const DISSOLVE_MS = 700

const SLIDER_CSS = `
.rfth{position:relative;width:100%;height:100vh;height:100svh;overflow:hidden;background:#050505;}
.rfth-slides{position:absolute;inset:0;}
.rfth-slide{position:absolute;inset:0;opacity:0;visibility:hidden;z-index:0;transition:opacity 600ms ease-in-out,visibility 600ms ease-in-out;}
.rfth-slide.is-active{opacity:1;visibility:visible;z-index:1;}
.rfth-grid{display:flex;flex-direction:column;width:100%;height:100%;}
.rfth-half{position:relative;height:50%;overflow:hidden;}
@media (min-width:768px){
  .rfth-grid{flex-direction:row;}
  .rfth-half{height:100%;width:50%;}
}
.rfth-copy{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:96px 32px 120px;}
.rfth-copy-inner{width:100%;max-width:36rem;}
.rfth-eyebrow{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#C9A227;letter-spacing:0.22em;font-size:12px;margin-bottom:1.25rem;}
.rfth-headline{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.1;letter-spacing:0.01em;font-size:clamp(1.75rem,3.6vw,3rem);margin-bottom:1.25rem;}
.rfth-sub{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:300;color:#C9A227;line-height:1.5;font-size:clamp(0.95rem,1.25vw,1.125rem);margin-bottom:1.5rem;}
.rfth-body{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:300;color:#FFFFFF;opacity:0.8;line-height:1.65;font-size:clamp(0.9rem,1.05vw,1rem);}
.rfth-visual{position:relative;width:100%;height:100%;}
.rfth-visual-fallback{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 25%,rgba(26,26,26,0.85) 0%,rgba(9,9,9,1) 62%),radial-gradient(80% 70% at 82% 88%,rgba(204,85,0,0.35) 0%,rgba(9,9,9,0) 55%);}
.rfth-visual-fallback::after{content:"";position:absolute;inset:0;background:radial-gradient(40% 40% at 68% 30%,rgba(201,162,39,0.28) 0%,rgba(9,9,9,0) 70%);}
.rfth-visual-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.rfth-divider{position:absolute;inset-block:0;left:50%;width:1px;background:rgba(201,162,39,0.18);z-index:10;pointer-events:none;}
.rfth-rail{position:absolute;right:22px;top:50%;transform:translateY(-50%);z-index:40;display:flex;flex-direction:column;align-items:center;gap:16px;}
.rfth-counter{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;letter-spacing:0.12em;color:rgba(255,255,255,0.45);user-select:none;}
.rfth-counter b{font-weight:400;color:#C9A227;}
.rfth-dots{display:flex;flex-direction:column;align-items:center;gap:2px;}
.rfth-dot{display:flex;align-items:center;justify-content:center;cursor:pointer;padding:7px;margin:-2px 0;background:transparent;border:0;}
.rfth-dot-mark{display:block;width:5px;height:5px;border-radius:9999px;background-color:rgba(255,255,255,0.3);transition:all 400ms ease-in-out;}
.rfth-dot:hover .rfth-dot-mark{background-color:#8AFF00;}
.rfth-dot[aria-current="true"] .rfth-dot-mark{width:8px;height:8px;background-color:#8AFF00;box-shadow:0 0 10px rgba(138,255,0,0.6);}
.rfth-actions{display:flex;flex-direction:column;align-items:stretch;gap:8px;margin-top:6px;}
.rfth-action{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:300;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;text-align:center;text-decoration:none;color:#C9A227;background:transparent;border:1px solid #C9A227;padding:10px 14px;cursor:pointer;transition:background-color 300ms ease-in-out,color 300ms ease-in-out,border-color 300ms ease-in-out;}
.rfth-action:hover,.rfth-action:focus-visible{background-color:#CC5500;border-color:#CC5500;color:#FFFFFF;outline:none;}
.rfth-action-bypass{color:rgba(255,255,255,0.6);border-color:rgba(255,255,255,0.25);}
.rfth-dissolve{position:fixed;inset:0;z-index:200;background:#050505;opacity:0;pointer-events:none;transition:opacity ${DISSOLVE_MS}ms ease-in-out;}
.rfth-dissolve.is-on{opacity:1;pointer-events:auto;}
@media (max-width:767px){
  .rfth-divider{display:none;}
  .rfth-rail{right:12px;gap:12px;}
  .rfth-action{font-size:10px;padding:8px 10px;letter-spacing:0.12em;}
}
@media (prefers-reduced-motion:reduce){
  .rfth-slide{transition:none;}
  .rfth-dissolve{transition:none;}
}
`

function Copy({ s }: { s: Slide }) {
  const showEyebrow = s.eyebrow !== s.headline
  return (
    <div className="rfth-copy">
      <div className="rfth-copy-inner">
        {showEyebrow && <p className="rfth-eyebrow">{s.eyebrow}</p>}
        <h2 className="rfth-headline">{s.headline}</h2>
        <p className="rfth-sub">{s.sub}</p>
        <p className="rfth-body">{s.body}</p>
      </div>
    </div>
  )
}

function Visual({ s }: { s: Slide }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="rfth-visual" role="img" aria-label={s.imageAlt}>
      <div className="rfth-visual-fallback" aria-hidden="true" />
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="rfth-visual-img"
          src={s.image}
          alt=""
          aria-hidden="true"
          loading={s.id === 1 ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

export default function SplitSlider() {
  const N = SLIDES.length
  const router = useRouter()
  const [active, setActive] = useState(0)
  const [dissolving, setDissolving] = useState(false)
  const dissolvedRef = useRef(false)

  // Remove the universal top/bottom frame bars while the intro slider is on
  // screen (RFT-158 §4). The bars re-appear — and stay fixed and stable — the
  // moment the slide-9 dissolve begins, so the hand-off to /product never jumps
  // (RFT-158 §5).
  useEffect(() => {
    document.body.classList.add('rft-hero-intro')
    return () => document.body.classList.remove('rft-hero-intro')
  }, [])

  const dissolveToProduct = useCallback(() => {
    if (dissolvedRef.current) return
    dissolvedRef.current = true
    // Bring the frame bars back before the fade so they anchor the transition.
    document.body.classList.remove('rft-hero-intro')
    setDissolving(true)
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => router.push(PRODUCT_HREF), reduce ? 0 : DISSOLVE_MS)
  }, [router])

  // Reaching the final slide (INTERCEPTOR) dissolves to /product.
  useEffect(() => {
    if (active === N - 1) dissolveToProduct()
  }, [active, N, dissolveToProduct])

  const goTo = useCallback(
    (index: number) => {
      setActive(Math.max(0, Math.min(N - 1, index)))
    },
    [N]
  )

  return (
    <section
      className="rfth"
      aria-label="RTFCT sovereign prologue"
      aria-roledescription="carousel"
    >
      <style dangerouslySetInnerHTML={{ __html: SLIDER_CSS }} />

      {/* Slides — exactly one is active at a time. Absolute containment means
          that even without JavaScript the slides overlay rather than stack. */}
      <div className="rfth-slides">
        {SLIDES.map((s, i) => {
          const copyLeft = i % 2 === 0
          const copy = <Copy s={s} />
          const left = copyLeft ? copy : <Visual s={s} />
          const right = copyLeft ? <Visual s={s} /> : copy
          return (
            <article
              key={s.id}
              className={`rfth-slide${i === active ? ' is-active' : ''}`}
              aria-hidden={i === active ? undefined : true}
              aria-label={`${s.id} of ${N}: ${s.headline}`}
            >
              <div className="rfth-grid">
                <div className="rfth-half rfth-half-left">{left}</div>
                <div className="rfth-half rfth-half-right">{right}</div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Center divider (desktop) */}
      <div className="rfth-divider" />

      {/* Right rail: one fixed 01/09 counter, nine dots, PRODUCT + BYPASS. */}
      <div className="rfth-rail">
        <div className="rfth-counter" aria-hidden="true">
          <b>{String(active + 1).padStart(2, '0')}</b> / {String(N).padStart(2, '0')}
        </div>

        <div className="rfth-dots" role="tablist" aria-label="Slide navigation">
          {SLIDES.map((s, i) => (
            <button
              type="button"
              key={s.id}
              className="rfth-dot"
              role="tab"
              aria-current={i === active ? 'true' : undefined}
              aria-label={`Go to slide ${s.id}: ${s.headline}`}
              onClick={() => goTo(i)}
            >
              <span className="rfth-dot-mark" aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="rfth-actions">
          <button
            type="button"
            className="rfth-action"
            onClick={dissolveToProduct}
          >
            Product
          </button>
          <button
            type="button"
            className="rfth-action rfth-action-bypass"
            onClick={dissolveToProduct}
          >
            Bypass
          </button>
        </div>
      </div>

      {/* Slide 9 dissolve → /product. The GlobalFrame bars stay fixed above this
          overlay throughout, so the transition never jumps. */}
      <div className={`rfth-dissolve${dissolving ? ' is-on' : ''}`} aria-hidden="true" />
    </section>
  )
}
