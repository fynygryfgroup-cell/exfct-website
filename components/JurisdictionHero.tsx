"use client";
import Link from 'next/link';

export default function JurisdictionsHero() {
  return (
    <section className="rft-jx-hero">
      <div className="rft-jx-copy-inner">
        <p className="rtfct-eyebrow" style={{ marginBottom: '1rem' }}>The Global Patchwork</p>
        <h1 className="rtfct-header-xl" style={{ marginBottom: '1.5rem' }}>Explore the Jurisdictions</h1>
        <p
          className="rtfct-body-lg"
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
            minHeight: '80px', // Standardized height
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          EU AI Act. US federal rules. Fifty state laws. No two are the same — and none of them wait.
          This is the regulatory landscape, and how RTFCT unifies compliance across it.
        </p>
        <div className="rft-jx-cta-row">
          <Link href="/exposure" className="prague-btn">
            <span className="a-btn-line" />
            CALCULATE RISK
          </Link>
          <Link href="/coverage" className="prague-btn-bone" style={{ marginLeft: '20px' }}>
            <span className="a-btn-line" />
            REGULATORY FEED
          </Link>
        </div>
      </div>
    </section>
  );
}