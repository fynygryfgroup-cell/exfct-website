// Jurisdictions above-the-fold — single-column, centered, no imagery. Pure
// presentational markup so the opening slider's §3 "torn photograph" transition
// can clone it into its two panels and hand off seamlessly.
export default function JurisdictionsHero() {
  return (
    <section className="rft-jx-hero">
      <div className="rft-jx-copy-inner">
        <p className="rtfct-eyebrow">The Global Patchwork</p>
        <h1 className="rtfct-header-xl">Explore the Jurisdictions</h1>
        <p className="rtfct-body-lg">
          EU AI Act. US federal rules. Fifty state laws. No two are the same — and none of them
          wait. This is the regulatory landscape, and how RTFCT unifies compliance across it.
        </p>
        <div className="rft-jx-cta-row">
          <a href="/exposure" className="prague-btn">
            <span className="a-btn-line" />
            CALCULATE RISK
          </a>
          <a href="/coverage" className="prague-btn-bone" style={{marginLeft: '20px'}}>
            <span className="a-btn-line" />
            REGULATORY FEED
          </a>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
    </section>
  )
}

const HERO_CSS = `
.rft-jx-hero{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;width:100%;min-height:calc(100vh - 216px);background:#050505;padding:96px 32px;}
.rft-jx-copy-inner{width:100%;max-width:64rem;}
.rft-jx-cta-row{display:flex;flex-direction:column;gap:1.25rem;justify-content:center;}
@media (min-width:640px){
  .rft-jx-cta-row{flex-direction:row;}
}
`
