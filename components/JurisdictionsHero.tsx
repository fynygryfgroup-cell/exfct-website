// Jurisdictions above-the-fold, laid out as a 50/50 split composition (copy on
// the left, hero visual on the right) so the opening slider's final slide can
// hand off to it seamlessly (see the §3 "torn photograph" transition). Pure
// presentational markup — safe to clone inside the slider's transition preview.
export default function JurisdictionsHero() {
  return (
    <section className="rft-jx-hero">
      <div className="rft-jx-copy">
        <div className="rft-jx-copy-inner">
          <p className="rft-jx-eyebrow">The Global Patchwork</p>
          <h1 className="rft-jx-headline">Explore the Jurisdictions</h1>
          <p className="rft-jx-subhead">
            EU AI Act. US federal rules. Fifty state laws. No two are the same — and none of them
            wait. This is the regulatory landscape, and how RTFCT unifies compliance across it.
          </p>
          <div className="rft-jx-cta-row">
            <a href="/exposure" className="rft-jx-cta">
              Calculate Your Risk &rarr;
            </a>
            <a href="/coverage" className="rft-jx-cta rft-jx-cta-muted">
              Access the Regulatory Feed &rarr;
            </a>
          </div>
        </div>
      </div>
      <div className="rft-jx-visual" role="img" aria-label="A globe overlaid with intersecting jurisdiction circles.">
        <div className="rft-jx-visual-fallback" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="rft-jx-visual-img"
          src="/assets/slides/slide-11.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
        />
      </div>

      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
    </section>
  )
}

const HERO_CSS = `
.rft-jx-hero{position:relative;display:flex;flex-direction:column;width:100%;min-height:calc(100vh - 216px);background:#090909;}
.rft-jx-copy{position:relative;width:100%;display:flex;align-items:center;justify-content:center;padding:48px 32px;}
.rft-jx-copy-inner{width:100%;max-width:34rem;}
.rft-jx-eyebrow{font-family:var(--font-montserrat),Montserrat,sans-serif;color:#e6ce7e;font-size:0.875rem;font-weight:300;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.5rem;}
.rft-jx-headline{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.08;font-size:clamp(2.5rem,5vw,4rem);margin-bottom:1.5rem;}
.rft-jx-subhead{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:rgba(255,255,255,0.7);line-height:1.6;font-size:clamp(1rem,1.35vw,1.25rem);margin-bottom:2rem;}
.rft-jx-cta-row{display:flex;flex-direction:column;gap:1rem;}
.rft-jx-cta{display:inline-block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;text-decoration:none;color:#e6ce7e;border:1px solid #e6ce7e;padding:16px 28px;text-align:center;transition:background-color 300ms ease-in-out,color 300ms ease-in-out,border-color 300ms ease-in-out;}
.rft-jx-cta:hover,.rft-jx-cta:focus-visible{background-color:#cc5500;border-color:#cc5500;color:#FFFFFF;outline:none;}
.rft-jx-cta-muted{color:rgba(255,255,255,0.7);border-color:rgba(255,255,255,0.25);}
.rft-jx-visual{position:relative;width:100%;height:40vh;}
.rft-jx-visual-fallback{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 25%,rgba(53,86,99,0.85) 0%,rgba(9,9,9,1) 62%),radial-gradient(80% 70% at 82% 88%,rgba(204,85,0,0.35) 0%,rgba(9,9,9,0) 55%);}
.rft-jx-visual-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
@media (min-width:768px){
  .rft-jx-hero{flex-direction:row;}
  .rft-jx-copy{width:50%;padding:64px 5vw;}
  .rft-jx-visual{width:50%;height:auto;}
}
`
