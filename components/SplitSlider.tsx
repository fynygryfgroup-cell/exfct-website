"use client"
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useHomeView } from './HomeViewContext'
import JurisdictionsHandoff from './JurisdictionsHandoff'
import JurisdictionsHero from './JurisdictionsHero'

interface Slide {
  id: number
  headline: string
  subhead: string
  image: string
  imageAlt: string
  cta: { label: string; href: string }
  contentType: 'image-first' | 'text-first'
}

const SLIDES: Slide[] = [
  {
    id: 1,
    contentType: 'image-first',
    headline: 'THE FALSE SUMMER',
    subhead: 'Organizations think they have time. Regulators are not waiting.',
    image: '/assets/slides/slide-01.webp',
    imageAlt: 'A calm ocean at sunset with a distant storm gathering on the horizon.',
    cta: { label: 'REVIEW THE PENALTY MATRIX', href: '/exposure' },
  },
  {
    id: 2,
    contentType: 'image-first',
    headline: 'THE COMPLIANCE STORM',
    subhead: '2027 will bring federal AI laws, EU AI Act fines, and state-level crackdowns.',
    image: '/assets/slides/slide-02.webp',
    imageAlt: 'A storm breaking over a city skyline lit by lightning.',
    cta: { label: 'CALCULATE YOUR RISK', href: '/exposure' },
  },
  {
    id: 3,
    contentType: 'image-first',
    headline: '1,095 DAYS',
    subhead: 'The retention anchor. In court, history is evidence. Its absence is liability.',
    image: '/assets/slides/slide-03.webp',
    imageAlt: 'A minimalist clock face reading 1,095 against a radial glow.',
    cta: { label: 'REVIEW THE INTERCEPTOR ARCHITECTURE', href: '/interceptor' },
  },
  {
    id: 4,
    contentType: 'text-first',
    headline: '$20,000 PER VIOLATION',
    subhead: 'Colorado SB 24-205. Uncapped. One violation costs nearly as much as one year of RTFCT.',
    image: '/assets/slides/slide-04.webp',
    imageAlt: 'A bar chart contrasting the annual RTFCT cost against uncapped violation fines.',
    cta: { label: 'DOWNLOAD THE FRAMEWORK', href: '/resources' },
  },
  {
    id: 5,
    contentType: 'text-first',
    headline: 'A POLICY IS NOT A CONTROL',
    subhead: 'Courts have already ruled. Adobe. SolarWinds. Capital One.',
    image: '/assets/slides/slide-05.webp',
    imageAlt: 'A gavel coming down on a stack of papers labelled Policy.',
    cta: { label: 'ACCESS THE REGULATORY FEED', href: '/coverage' },
  },
  {
    id: 6,
    contentType: 'image-first',
    headline: 'THE STATE PATCHWORK',
    subhead: '50 jurisdictions. Incompatible definitions. No preemption.',
    image: '/assets/slides/slide-06.webp',
    imageAlt: 'A fractured map of the United States, each state a different shade, cracks running between them.',
    cta: { label: 'REVIEW THE PENALTY MATRIX', href: '/exposure' },
  },
  {
    id: 7,
    contentType: 'image-first',
    headline: 'THE GLOBAL PATCHWORK',
    subhead: 'EU AI Act. US Federal Rules. 50 State Laws. No two are the same.',
    image: '/assets/slides/slide-07.webp',
    imageAlt: 'A world map overlaid with intersecting jurisdiction circles.',
    cta: { label: 'DOWNLOAD THE FRAMEWORK', href: '/resources' },
  },
  {
    id: 8,
    contentType: 'text-first',
    headline: 'TRUMP EO 14409: JUNE 2, 2026',
    subhead: '"Voluntary" 30-day federal review. Your models are now in the permanent record.',
    image: '/assets/slides/slide-08.webp',
    imageAlt: 'The US Capitol building with a clock overlay marking a countdown.',
    cta: { label: 'CALCULATE YOUR RISK', href: '/exposure' },
  },
  {
    id: 9,
    contentType: 'text-first',
    headline: 'EU VOTE: JUNE 16, 2026',
    subhead: 'Parliament delays high-risk enforcement to December 2027. Not a reprieve. A trap.',
    image: '/assets/slides/slide-09.webp',
    imageAlt: 'The EU flag with a countdown timer over its ring of stars.',
    cta: { label: 'DOWNLOAD THE EVIDENCE DOCKET', href: '/resources' },
  },
  {
    id: 10,
    contentType: 'image-first',
    headline: 'THE RTFCT DIFFERENCE',
    subhead: 'Structural compliance as infrastructure. No more "reasonable effort."',
    image: '/assets/slides/slide-10.webp',
    imageAlt: 'A 3D render of the RTFCT architecture: Sovereign Vault, Interceptor, Forge, Gateway.',
    cta: { label: 'EXPLORE PLANS', href: '/plans' },
  },
  {
    id: 11,
    contentType: 'image-first',
    headline: 'EXPLORE THE JURISDICTIONS',
    subhead: 'Dive into the global regulatory landscape and how RTFCT unifies compliance.',
    image: '/assets/slides/slide-11.webp',
    imageAlt: 'A globe with glowing latitude and longitude lines and hotspots over key jurisdictions.',
    cta: { label: 'EXPLORE JURISDICTIONS', href: '/jurisdictions' },
  },
]

const SLIDER_CSS = `
.rfth{position:relative;width:100%;height:100%;overflow:hidden;background:#050505;}
.rfth-slides{position:absolute;inset:0;}
.rfth-slide{position:absolute;inset:0;opacity:0;visibility:hidden;z-index:0;transition:opacity 500ms ease-in-out,visibility 500ms ease-in-out;}
.rfth-slide.is-active{opacity:1;visibility:visible;z-index:1;}
.rfth-grid{display:flex;flex-direction:column;width:100%;height:100%;}
.rfth-half{position:relative;height:50%;overflow:hidden;}
.rfth-slide.is-active .rfth-half-left{animation:rfthEnterUp 500ms ease-in-out both;}
.rfth-slide.is-active .rfth-half-right{animation:rfthEnterDown 500ms ease-in-out both;}
@media (min-width:768px){
  .rfth-grid{flex-direction:row;}
  .rfth-half{height:100%;width:50%;}
}
@keyframes rfthEnterUp{from{opacity:0;transform:translateY(44px);}to{opacity:1;transform:translateY(0);}}
@keyframes rfthEnterDown{from{opacity:0;transform:translateY(-44px);}to{opacity:1;transform:translateY(0);}}
@media (prefers-reduced-motion:reduce){
  .rfth-slide.is-active .rfth-half-left,.rfth-slide.is-active .rfth-half-right{animation:none;}
}
.rfth-copy{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:96px 32px 120px;}
.rfth-copy-inner{width:100%;max-width:34rem;}
.rfth-headline{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.08;letter-spacing:0.01em;font-size:clamp(2rem,4.6vw,4rem);margin-bottom:1.5rem;}
.rfth-subhead{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:#FFFFFF;opacity:0.72;line-height:1.6;font-size:clamp(1rem,1.35vw,1.125rem);margin-bottom:2rem;}
.rfth-cta{display:inline-block;font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;font-size:12px;letter-spacing:0.18em;text-transform:uppercase;text-decoration:none;color:#C9A227;border:1px solid #C9A227;padding:14px 22px;transition:background-color 300ms ease-in-out,color 300ms ease-in-out,border-color 300ms ease-in-out;}
.rfth-cta:hover,.rfth-cta:focus-visible{background-color:#cc5500;border-color:#cc5500;color:#FFFFFF;outline:none;}
.rfth-visual{position:relative;width:100%;height:100%;}
.rfth-visual-fallback{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 25%,rgba(26,26,26,0.85) 0%,rgba(9,9,9,1) 62%),radial-gradient(80% 70% at 82% 88%,rgba(204,85,0,0.35) 0%,rgba(9,9,9,0) 55%);}
.rfth-visual-fallback::after{content:"";position:absolute;inset:0;background:radial-gradient(40% 40% at 68% 30%,rgba(201,162,39,0.28) 0%,rgba(9,9,9,0) 70%);}
.rfth-visual-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.rfth-divider{position:absolute;inset-block:0;left:50%;width:1px;background:rgba(201,162,39,0.18);z-index:10;pointer-events:none;}
.rfth-arrow{display:flex;align-items:center;justify-content:center;width:48px;height:48px;background:transparent;border:1px solid rgba(201,162,39,0.4);color:#C9A227;cursor:pointer;transition:background-color 300ms ease-in-out,border-color 300ms ease-in-out,color 300ms ease-in-out;padding:0;}
.rfth-arrow:hover:not(:disabled),.rfth-arrow:focus-visible:not(:disabled){background-color:#cc5500;border-color:#cc5500;color:#FFFFFF;outline:none;}
.rfth-arrow:disabled{opacity:0.3;cursor:default;}
.rfth-arrow svg{width:22px;height:22px;}
.rfth-counter{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:11px;letter-spacing:0.12em;color:rgba(255,255,255,0.45);user-select:none;}
.rfth-counter span.rfth-counter-active{font-weight:400;color:#C9A227;}
.rfth-dots{display:flex;flex-direction:column;align-items:center;gap:2px;}
.rfth-dot{display:flex;align-items:center;justify-content:center;cursor:pointer;padding:7px;margin:-2px 0;background:transparent;border:0;}
.rfth-dot-mark{display:block;width:5px;height:5px;border-radius:9999px;background-color:rgba(255,255,255,0.3);transition:all 400ms ease-in-out;}
.rfth-dot:hover .rfth-dot-mark{background-color:#8AFF00;}
.rfth-dot[aria-current="true"] .rfth-dot-mark{width:8px;height:8px;background-color:#8AFF00;box-shadow:0 0 10px rgba(138,255,0,0.6);}

/* Glassmorphic Executive View Enhancement */
.exec-glass-overlay { 
  position: absolute; 
  inset: 0; 
  opacity: 0; 
  transition: opacity 0.3s ease-in-out; 
  pointer-events: none; 
}
.rfth-exec-card:hover .exec-glass-overlay { 
  opacity: 1; 
  pointer-events: auto; 
}
.glassmorphic { 
  background: rgba(5, 5, 5, 0.85); 
  backdrop-filter: blur(12px); 
  -webkit-backdrop-filter: blur(12px); 
  width: 100%; 
  height: 100%; 
  display: flex; 
  flex-direction: column; 
  justify-content: flex-end; 
  padding: 28px; 
  box-sizing: border-box; 
}
.glassmorphic:hover { 
  border-color: rgba(204, 85, 0, 0.5); 
}
.exec-text-overlay { 
  width: 100%; 
  height: 100%; 
  display: flex; 
  flex-direction: column; 
  justify-content: flex-end; 
  padding: 28px; 
  box-sizing: border-box; 
}
.exec-image-overlay { 
  width: 100%; 
  height: 100%; 
  position: relative; 
}
.exec-image-overlay .rfth-visual { 
  position: absolute; 
  inset: 0; 
}

@media (max-width:767px){
  .rfth-divider{display:none;}
}
.rfth-brief{width:100%;height:100%;overflow-y:auto;background:#050505;padding:48px 20px 120px;}
.rfth-exec-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:16px;max-width:1400px;margin:0 auto;}
.rfth-exec-card{position:relative;overflow:hidden;background:rgba(5,5,5,0.35);border:1px solid rgba(255,255,255,0.08);backdrop-filter:blur(10px);min-height:260px;transition:border-color 400ms ease;cursor:pointer;}
.rfth-exec-card:hover{border-color:rgba(201,162,39,0.55);}
.rfth-exec-primary{grid-column:span 4;min-height:360px;}
.rfth-exec-secondary{grid-column:span 3;}
.rfth-exec-layer{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;transition:opacity 500ms ease-in-out,filter 500ms ease-in-out,transform 500ms ease-in-out;}
.rfth-exec-layer .rfth-visual{position:absolute;inset:0;width:100%;height:100%;}
.rfth-exec-layer-a{opacity:1;filter:blur(0);transform:scale(1);pointer-events:auto;}
.rfth-exec-layer-b{opacity:0;filter:blur(10px);transform:scale(1.04);pointer-events:none;}
.rfth-exec-card:hover .rfth-exec-layer-a{opacity:0;filter:blur(8px);transform:scale(1.04);pointer-events:none;}
.rfth-exec-card:hover .rfth-exec-layer-b{opacity:1;filter:blur(0);transform:scale(1);pointer-events:auto;}
.rfth-exec-number{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.16em;color:#C9A227;margin-bottom:14px;}
.rfth-exec-title{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.15;font-size:clamp(1.25rem,2.2vw,1.65rem);margin-bottom:12px;}
.rfth-exec-body{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:#FFFFFF;opacity:0.76;line-height:1.55;font-size:clamp(0.85rem,1.1vw,0.95rem);margin-bottom:20px;}
.rfth-exec-metric{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.2;font-size:clamp(1.1rem,1.8vw,1.35rem);margin-bottom:12px;}
.rfth-exec-tease{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:#FFFFFF;opacity:0.64;line-height:1.5;font-size:clamp(0.8rem,1vw,0.9rem);}
@media (max-width:1023px){.rfth-exec-primary,.rfth-exec-secondary{grid-column:span 6;min-height:300px;}}
@media (max-width:767px){.rfth-exec-grid{gap:12px;}.rfth-exec-primary,.rfth-exec-secondary{grid-column:1 / -1;}.rfth-exec-card{min-height:240px;}.rfth-brief{padding-left:16px;padding-right:16px;}}
`

/* Executive View - 12 Card Grid Layout */
.rfth-exec-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:16px;max-width:1400px;margin:0 auto;padding:48px 20px 120px;}
.rfth-exec-card{position:relative;overflow:hidden;background:rgba(5,5,5,0.2);border:1px solid rgba(255,255,255,0.08);min-height:260px;transition:all 400ms ease;cursor:pointer;text-decoration:none;color:inherit;}
.rfth-exec-card:hover{border-color:rgba(201,162,39,0.55);}

/* Base content - always visible */
.exec-base{position:relative;width:100%;height:100%;}
.exec-text-content{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;}
.exec-image-content{position:absolute;inset:0;}
.exec-card-image{width:100%;height:100%;object-fit:cover;}

/* Glassmorphic overlay - shown on hover */
.exec-glass-overlay{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity 400ms ease,visibility 400ms ease;pointer-events:none;}
.rfth-exec-card:hover .exec-glass-overlay{opacity:1;visibility:visible;pointer-events:auto;}
.glassmorphic{background:rgba(5,5,5,0.6);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.1);}

/* Glassmorphic overlays */
.glassmorphic.exec-image-overlay{position:absolute;inset:0;}
.glassmorphic.exec-image-overlay img{width:100%;height:100%;object-fit:cover;}
.glassmorphic.exec-text-overlay{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;}

/* Text styling for cards */
.rfth-exec-number{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.16em;color:#C9A227;margin-bottom:14px;}
.rfth-exec-title{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.15;font-size:clamp(1.25rem,2.2vw,1.65rem);margin-bottom:12px;}
.rfth-exec-body{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:#FFFFFF;opacity:0.76;line-height:1.55;font-size:clamp(0.85rem,1.1vw,0.95rem);margin-bottom:20px;}

/* Responsive */
@media (max-width:1023px){
  .rfth-exec-grid{gap:12px;}
  .rfth-exec-card[style*="grid-column: span 4"],.rfth-exec-card[style*="grid-column: span 3"]{grid-column:span 6;min-height:300px;}
}
@media (max-width:767px){
  .rfth-exec-grid{gap:12px;padding-left:16px;padding-right:16px;}
  .rfth-exec-card[style*="grid-column: span 4"],.rfth-exec-card[style*="grid-column: span 3"]{grid-column:1 / -1;min-height:240px;}
}
`

function Copy({ s, onCtaClick }: { s: Slide; onCtaClick?: (e: React.MouseEvent) => void }) {
  return (
    <div className="rfth-copy">
      <div className="rfth-copy-inner">
        <h2 className="rfth-headline">{s.headline}</h2>
        <p className="rfth-subhead">{s.subhead}</p>
        <a className="prague-btn" href={s.cta.href} onClick={onCtaClick}>
          <span className="a-btn-line" />
          {s.cta.label}
        </a>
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

function ExecCopy({ s, i }: { s: Slide; i: number }) {
  return (
    <div className="rfth-exec-copy">
      <p className="rfth-exec-number">{String(i + 1).padStart(2, '0')} / {'12'}</p>
      <h2 className="rfth-exec-title">{s.headline}</h2>
      <p className="rfth-exec-body">{s.subhead}</p>
      <a className="prague-btn" href={s.cta.href}>
        <span className="a-btn-line" />
        {s.cta.label}
      </a>
    </div>
  )
}

function ExecTease({ s }: { s: Slide }) {
  return (
    <div className="rfth-exec-tease">
      <p className="rfth-exec-metric">{s.headline}</p>
      <p className="rfth-exec-body">{s.subhead}</p>
      <a className="prague-btn" href={s.cta.href}>
        <span className="a-btn-line" />
        {s.cta.label}
      </a>
    </div>
  )
}

function ExecCard({ s, i }: { s: Slide; i: number }) {
  const primary = i < 3
  const isImageFirst = s.contentType === 'image-first'
  
  // For primary cards (first 3), use the original layer-based approach
  if (primary) {
    const a = <Visual s={s} />
    const b = <ExecCopy s={s} i={i} />
    return (
      <article className="rfth-exec-card rfth-exec-primary">
        <div className="rfth-exec-layer rfth-exec-layer-a">{a}</div>
        <div className="rfth-exec-layer rfth-exec-layer-b">{b}</div>
      </article>
    )
  }
  
  // For secondary cards (4-11), use glassmorphic hover
  // Image-first: show image by default, text on hover
  // Text-first: show text by default, image on hover
  return (
    <article className="rfth-exec-card rfth-exec-secondary">
      {/* Base content - always visible */}
      <div className="exec-base-content">
        {isImageFirst ? (
          <Visual s={s} />
        ) : (
          <div className="exec-text-overlay">
            <p className="rfth-exec-number">{String(i + 1).padStart(2, '0')} / 12</p>
            <h3 className="rfth-exec-title">{s.headline}</h3>
            <p className="rfth-exec-body">{s.subhead}</p>
          </div>
        )}
      </div>
      
      {/* Glassmorphic overlay - shown on hover */}
      <div className="exec-glass-overlay">
        {isImageFirst ? (
          <div className="glassmorphic exec-text-overlay">
            <p className="rfth-exec-number">{String(i + 1).padStart(2, '0')} / 12</p>
            <h3 className="rfth-exec-title">{s.headline}</h3>
            <p className="rfth-exec-body">{s.subhead}</p>
            <a className="rtfct-btn" href={s.cta.href}>
              {s.cta.label}
            </a>
          </div>
        ) : (
          <div className="glassmorphic exec-image-overlay">
            <Visual s={s} />
          </div>
        )}
      </div>
    </article>
  )
}

// 12th card - Whitepapers
const WHITEPAPER_SLIDE: Slide = {
  id: 12,
  headline: 'WHITEPAPERS',
  subhead: 'Deep dive into structural compliance, regulatory theatre, and the cost of inaction.',
  image: '',
  imageAlt: '',
  cta: { label: 'READ WHITEPAPERS', href: '/resources/whitepapers' },
  contentType: 'text-first',
};


function ExecutiveBrief() {
  // 12 cards: 11 slides + 1 whitepaper
  const cards = [
    // Card 1-11: Regular slides
    ...SLIDES.map(s => ({
      ...s,
      // Determine if text-light or text-heavy based on subhead length
      type: s.subhead.length < 100 ? 'text-light' : 'text-heavy'
    })),
    // Card 12: Whitepapers
    {
      id: 12,
      headline: 'WHITEPAPERS',
      subhead: 'Deep dive into structural compliance, regulatory theatre, and the cost of inaction.',
      image: '',
      imageAlt: '',
      cta: { label: 'READ WHITEPAPERS', href: '/resources/whitepapers' },
      contentType: 'text-first',
      type: 'text-light'
    }
  ]

  return (
    <section className="rfth-brief" aria-label="Executive brief">
      <div className="rfth-exec-grid">
        {cards.map((card, index) => {
          // Special handling for card 11 (Jurisdictions) and 12 (Whitepapers)
          const isJurisdictions = index === 10  // 11th card (0-indexed)
          const isWhitepapers = index === 11  // 12th card
          
          // Link to respective pages
          const href = isJurisdictions ? '/jurisdictions' : isWhitepapers ? '/resources/whitepapers' : card.cta.href
          
          // For text-light: show text by default, image on hover
          // For text-heavy: show image by default, text on glassmorphic hover
          const isTextLight = card.type === 'text-light'
          
          return (
            <a
              key={card.id}
              href={href}
              className="rfth-exec-card"
              style={{
                gridColumn: index < 3 ? 'span 4' : 'span 3',
                minHeight: index < 3 ? '360px' : '260px'
              }}
            >
              {/* Base content - always visible */}
              <div className="exec-base">
                {isTextLight ? (
                  // Text-light: show text by default
                  <div className="exec-text-content">
                    <p className="rfth-exec-number">{String(index + 1).padStart(2, '0')} / 12</p>
                    <h3 className="rfth-exec-title">{card.headline}</h3>
                    <p className="rfth-exec-body">{card.subhead}</p>
                  </div>
                ) : (
                  // Text-heavy: show image by default
                  card.image && (
                    <div className="exec-image-content">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.image}
                        alt={card.imageAlt || card.headline}
                        className="exec-card-image"
                        loading="lazy"
                      />
                    </div>
                  )
                )}
              </div>

              {/* Glassmorphic overlay - shown on hover */}
              <div className="exec-glass-overlay">
                {isTextLight ? (
                  // Text-light: show image on hover
                  card.image && (
                    <div className="glassmorphic exec-image-overlay">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.image}
                        alt={card.imageAlt || card.headline}
                        className="exec-hover-image"
                        loading="lazy"
                      />
                    </div>
                  )
                ) : (
                  // Text-heavy: show text on glassmorphic hover
                  <div className="glassmorphic exec-text-overlay">
                    <p className="rfth-exec-number">{String(index + 1).padStart(2, '0')} / 12</p>
                    <h3 className="rfth-exec-title">{card.headline}</h3>
                    <p className="rfth-exec-body">{card.subhead}</p>
                  </div>
                )}
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}


export default function SplitSlider() {
  const N = SLIDES.length
  const router = useRouter()
  const rootRef = useRef<HTMLElement>(null)
  const { view, activeSlide, nextSlide, prevSlide, goToSlide } = useHomeView()
  const [transitioning, setTransitioning] = useState(false)
  const lockedRef = useRef(false)

  useEffect(() => {
    if (activeSlide === N - 1) setTransitioning(true)
  }, [activeSlide, N])

  useEffect(() => {
    if (view !== 'deck') return
    const root = rootRef.current
    if (!root) return

    const COOLDOWN = 500
    const WHEEL_IDLE = 260

    let unlockTimer: number | undefined
    const scheduleUnlock = (ms: number) => {
      if (unlockTimer) window.clearTimeout(unlockTimer)
      unlockTimer = window.setTimeout(() => {
        lockedRef.current = false
      }, ms)
    }

    const advance = (dir: 1 | -1) => {
      if (dir === 1) nextSlide()
      else prevSlide()
    }

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return
      e.preventDefault()
      if (lockedRef.current) {
        scheduleUnlock(WHEEL_IDLE)
        return
      }
      lockedRef.current = true
      advance(e.deltaY > 0 ? 1 : -1)
      scheduleUnlock(WHEEL_IDLE)
    }
    const onKey = (e: KeyboardEvent) => {
      const forward = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight'
      const back = e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft'
      if (!forward && !back) return
      e.preventDefault()
      if (lockedRef.current) return
      lockedRef.current = true
      advance(forward ? 1 : -1)
      scheduleUnlock(COOLDOWN)
    }
    let touchStartY = 0
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0
    }
    const onTouchEnd = (e: TouchEvent) => {
      const endY = e.changedTouches[0]?.clientY ?? touchStartY
      const dy = touchStartY - endY
      if (Math.abs(dy) <= 40 || lockedRef.current) return
      lockedRef.current = true
      advance(dy > 0 ? 1 : -1)
      scheduleUnlock(COOLDOWN)
    }

    root.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    root.addEventListener('touchstart', onTouchStart, { passive: true })
    root.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      if (unlockTimer) window.clearTimeout(unlockTimer)
      root.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      root.removeEventListener('touchstart', onTouchStart)
      root.removeEventListener('touchend', onTouchEnd)
    }
  }, [N, view, nextSlide, prevSlide])

  if (view === 'executive') {
    return <ExecutiveBrief />
  }

  return (
    <section
      ref={rootRef}
      className="rfth"
      aria-label="RTFCT global patchwork prologue"
      aria-roledescription="carousel"
    >
      <style dangerouslySetInnerHTML={{ __html: SLIDER_CSS }} />

      <div className="rfth-slides">
        {SLIDES.map((s, i) => {
          const copyLeft = i % 2 !== 0
          const isFinal = i === N - 1
          const copy = <Copy s={s} />
          const left = copyLeft ? copy : <Visual s={s} />
          const right = copyLeft ? <Visual s={s} /> : copy
          return (
            <article
              key={s.id}
              className={`rfth-slide${i === activeSlide ? ' is-active' : ''}`}
              aria-hidden={i === activeSlide ? undefined : true}
              aria-label={`${s.id} of ${N}: ${s.headline}`}
            >
              {isFinal ? (
                <JurisdictionsHero />
              ) : (
                <div className="rfth-grid">
                  <div className="rfth-half rfth-half-left">{left}</div>
                  <div className="rfth-half rfth-half-right">{right}</div>
                </div>
              )}
            </article>
          )
        })}
      </div>

      <div className="rfth-divider" />

      <div className="rfth-rail">
        <button
          type="button"
          className="rfth-arrow"
          aria-label="Previous slide"
          onClick={() => goToSlide(activeSlide - 1)}
          disabled={activeSlide === 0}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 15l6-6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="rfth-counter" aria-hidden="true">
          <span className="rfth-counter-active">{String(activeSlide + 1).padStart(2, '0')}</span> / {String(N).padStart(2, '0')}
        </div>

        <div className="rfth-dots" role="tablist" aria-label="Slide navigation">
          {SLIDES.map((s, i) => (
            <button
              type="button"
              key={s.id}
              className="rfth-dot"
              role="tab"
              aria-current={i === activeSlide ? 'true' : undefined}
              aria-label={`Go to slide ${s.id}: ${s.headline}`}
              onClick={() => goToSlide(i)}
            >
              <span className="rfth-dot-mark" aria-hidden="true" />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="rfth-arrow"
          aria-label="Next slide"
          onClick={() => goToSlide(activeSlide + 1)}
          disabled={activeSlide === N - 1}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {transitioning && (
        <JurisdictionsHandoff onComplete={() => router.push('/jurisdictions')} />
      )}
    </section>
  )
}
