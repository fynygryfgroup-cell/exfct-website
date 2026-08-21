"use client"
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FRAME } from '@/lib/frame'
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
    cta: { label: 'REVIEW MATRIX', href: '/exposure' },
  },
  {
    id: 2,
    contentType: 'image-first',
    headline: 'THE COMPLIANCE STORM',
    subhead: '2027 will bring federal AI laws, EU AI Act fines, and state-level crackdowns.',
    image: '/assets/slides/slide-02.webp',
    imageAlt: 'A storm breaking over a city skyline lit by lightning.',
    cta: { label: 'CALCULATE RISK', href: '/exposure' },
  },
  {
    id: 3,
    contentType: 'image-first',
    headline: '1,095 DAYS',
    subhead: 'The retention anchor. In court, history is evidence. Its absence is liability.',
    image: '/assets/slides/slide-03.webp',
    imageAlt: 'A minimalist clock face reading 1,095 against a radial glow.',
    cta: { label: 'SEE ARCHITECTURE', href: '/interceptor' },
  },
  {
    id: 4,
    contentType: 'text-first',
    headline: '$20,000 PER VIOLATION',
    subhead: 'Colorado SB 24-205. Uncapped. One violation costs nearly as much as one year of RTFCT.',
    image: '/assets/slides/slide-04.webp',
    imageAlt: 'A bar chart contrasting the annual RTFCT cost against uncapped violation fines.',
    cta: { label: 'GET FRAMEWORK', href: '/resources' },
  },
  {
    id: 5,
    contentType: 'text-first',
    headline: 'A POLICY IS NOT A CONTROL',
    subhead: 'Courts have already ruled. Adobe. SolarWinds. Capital One.',
    image: '/assets/slides/slide-05.webp',
    imageAlt: 'A gavel coming down on a stack of papers labelled Policy.',
    cta: { label: 'REGULATORY FEED', href: '/coverage' },
  },
  {
    id: 6,
    contentType: 'image-first',
    headline: 'THE STATE PATCHWORK',
    subhead: '50 jurisdictions. Incompatible definitions. No preemption.',
    image: '/assets/slides/slide-06.webp',
    imageAlt: 'A fractured map of the United States, each state a different shade, cracks running between them.',
    cta: { label: 'REVIEW MATRIX', href: '/exposure' },
  },
  {
    id: 7,
    contentType: 'image-first',
    headline: 'THE GLOBAL PATCHWORK',
    subhead: 'EU AI Act. US Federal Rules. 50 State Laws. No two are the same.',
    image: '/assets/slides/slide-07.webp',
    imageAlt: 'A world map overlaid with intersecting jurisdiction circles.',
    cta: { label: 'GET FRAMEWORK', href: '/resources' },
  },
  {
    id: 8,
    contentType: 'text-first',
    headline: 'TRUMP EO 14409: JUNE 2, 2026',
    subhead: '"Voluntary" 30-day federal review. Your models are now in the permanent record.',
    image: '/assets/slides/slide-08.webp',
    imageAlt: 'The US Capitol building with a clock overlay marking a countdown.',
    cta: { label: 'CALCULATE RISK', href: '/exposure' },
  },
  {
    id: 9,
    contentType: 'text-first',
    headline: 'EU VOTE: JUNE 16, 2026',
    subhead: 'Parliament delays high-risk enforcement to December 2027. Not a reprieve. A trap.',
    image: '/assets/slides/slide-09.webp',
    imageAlt: 'The EU flag with a countdown timer over its ring of stars.',
    cta: { label: 'GET DOCKET', href: '/resources' },
  },
  {
    id: 10,
    contentType: 'image-first',
    headline: 'THE RTFCT DIFFERENCE',
    subhead: 'Structural compliance as infrastructure. No more "reasonable effort."',
    image: '/assets/slides/slide-10.webp',
    imageAlt: 'A 3D render of the RTFCT architecture: Sovereign Vault, Interceptor, Forge, Gateway.',
    cta: { label: 'SEE PLANS', href: '/plans' },
  },
  {
    id: 11,
    contentType: 'image-first',
    headline: 'EXPLORE THE JURISDICTIONS',
    subhead: 'Dive into the global regulatory landscape and how RTFCT unifies compliance.',
    image: '/assets/slides/slide-11.webp',
    imageAlt: 'A globe with glowing latitude and longitude lines and hotspots over key jurisdictions.',
    cta: { label: 'EXPLORE', href: '/jurisdictions' },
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

.rfth-dot{display:flex;align-items:center;justify-content:center;cursor:pointer;padding:7px;margin:-2px 0;background:transparent;border:0;}
.rfth-dot-mark{display:block;width:5px;height:5px;border-radius:9999px;background-color:rgba(255,255,255,0.3);transition:all 400ms ease-in-out;}
.rfth-dot:hover .rfth-dot-mark{background-color:#8AFF00;}
.rfth-dot[aria-current="true"] .rfth-dot-mark{width:8px;height:8px;background-color:#8AFF00;box-shadow:0 0 10px rgba(138,255,0,0.6);}

@media (max-width:767px){
  .rfth-divider{display:none;}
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

const EXEC_CSS = `
.rfth-brief{position:relative;width:100%;height:100%;background:#050505;overflow:hidden;}
.rfth-exec-grid{display:grid;width:100%;height:100%;gap:8px;padding:10px;box-sizing:border-box;grid-template-columns:repeat(2,1fr);grid-auto-rows:minmax(150px,1fr);overflow-y:auto;}
@media (min-width:768px){
  .rfth-exec-grid{grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);grid-auto-rows:auto;overflow:hidden;}
}
@media (min-width:1024px){
  .rfth-exec-grid{grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);padding:12px ${FRAME.left + 12}px 12px ${FRAME.right + 12}px;}
}
.rfth-exec-card{position:relative;display:block;overflow:hidden;background:#0A0A1A;border:1px solid rgba(255,255,255,0.08);text-decoration:none;color:inherit;transition:border-color 300ms ease-in-out;}
.rfth-exec-card:hover,.rfth-exec-card:focus-visible{border-color:#C9A227;outline:none;}
.rfth-exec-art{position:absolute;inset:0;}
.rfth-exec-art-fallback{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 25%,rgba(26,26,26,0.9) 0%,rgba(9,9,9,1) 62%),radial-gradient(80% 70% at 82% 88%,rgba(204,85,0,0.35) 0%,rgba(9,9,9,0) 55%);}
.rfth-exec-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.3;filter:grayscale(1);transform:scale(1);transition:opacity 500ms ease-in-out,filter 500ms ease-in-out,transform 700ms ease-in-out;}
.rfth-exec-card:hover .rfth-exec-art img,.rfth-exec-card:focus-visible .rfth-exec-art img{opacity:0.85;filter:grayscale(0);transform:scale(1.06);}
.rfth-exec-scrim{position:absolute;inset:0;background:linear-gradient(to top,rgba(5,5,5,0.92) 0%,rgba(5,5,5,0.45) 55%,rgba(5,5,5,0.15) 100%);}
.rfth-exec-face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:16px;}
.rfth-exec-number{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:9px;font-weight:400;letter-spacing:0.16em;color:#C9A227;margin-bottom:8px;}
.rfth-exec-title{font-family:var(--font-montserrat),Montserrat,sans-serif;text-transform:uppercase;font-weight:300;color:#FFFFFF;line-height:1.16;letter-spacing:0.01em;font-size:clamp(0.9rem,1.25vw,1.2rem);margin:0;}
.rfth-exec-reveal{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:16px;background:rgba(5,5,5,0.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;transform:translateY(10px);transition:opacity 350ms ease-in-out,transform 350ms ease-in-out;pointer-events:none;}
.rfth-exec-card:hover .rfth-exec-reveal,.rfth-exec-card:focus-visible .rfth-exec-reveal{opacity:1;transform:translateY(0);}
.rfth-exec-body{font-family:var(--font-montserrat),Montserrat,sans-serif;font-weight:400;color:#FFFFFF;opacity:0.78;line-height:1.5;font-size:clamp(0.72rem,0.85vw,0.85rem);margin:10px 0 14px;}
.rfth-exec-go{font-family:var(--font-montserrat),Montserrat,sans-serif;font-size:10px;font-weight:400;letter-spacing:0.18em;text-transform:uppercase;color:#C9A227;}
.rfth-exec-go::after{content:" \\2192";}
@media (prefers-reduced-motion:reduce){
  .rfth-exec-art img,.rfth-exec-reveal{transition:none;}
}
`

interface ExecCard {
  id: number
  headline: string
  subhead: string
  image: string
  imageAlt: string
  cta: { label: string; href: string }
}

const EXEC_CARDS: ExecCard[] = [
  ...SLIDES.map(({ id, headline, subhead, image, imageAlt, cta }) => ({
    id,
    headline,
    subhead,
    image,
    imageAlt,
    cta,
  })),
  {
    id: 12,
    headline: 'WHITEPAPERS',
    subhead: 'Deep dive into structural compliance, regulatory theatre, and the cost of inaction.',
    image: '',
    imageAlt: '',
    cta: { label: 'READ WHITEPAPERS', href: '/resources/whitepapers' },
  },
]

function ExecTile({ card, index, total }: { card: ExecCard; index: number; total: number }) {
  const [failed, setFailed] = useState(false)
  return (
    <a className="rfth-exec-card" href={card.cta.href}>
      <div className="rfth-exec-art" aria-hidden="true">
        <div className="rfth-exec-art-fallback" />
        {card.image && !failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.image} alt="" loading="lazy" onError={() => setFailed(true)} />
        )}
        <div className="rfth-exec-scrim" />
      </div>
      <div className="rfth-exec-face">
        <p className="rfth-exec-number">
          {String(index + 1).padStart(2, '0')} / {total}
        </p>
        <h3 className="rfth-exec-title">{card.headline}</h3>
      </div>
      <div className="rfth-exec-reveal">
        <h3 className="rfth-exec-title">{card.headline}</h3>
        <p className="rfth-exec-body">{card.subhead}</p>
        <span className="rfth-exec-go">{card.cta.label}</span>
      </div>
    </a>
  )
}

function ExecutiveBrief() {
  return (
    <section className="rfth-brief" aria-label="Executive brief">
      <style dangerouslySetInnerHTML={{ __html: EXEC_CSS }} />
      <div className="rfth-exec-grid">
        {EXEC_CARDS.map((card, index) => (
          <ExecTile key={card.id} card={card} index={index} total={EXEC_CARDS.length} />
        ))}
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

      

      {transitioning && (
        <JurisdictionsHandoff onComplete={() => router.push('/jurisdictions')} />
      )}
    </section>
  )
}
