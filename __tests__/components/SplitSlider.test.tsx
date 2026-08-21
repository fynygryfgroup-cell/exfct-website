import React from 'react'
import { HomeViewProvider, useHomeView, HomeView } from '@/components/HomeViewContext'
import { render, screen, fireEvent, act } from '@testing-library/react'
import SplitSlider from '@/components/SplitSlider'

// The slider uses the App Router for the silent /jurisdictions hand-off.
const push = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}))

// Global Patchwork split-slider hero — ten narrative slides plus a final
// jurisdictions slide. One slide is active at a time via absolute containment
// + crossfade; prev/next arrows and the counter live in the SubBar. Reaching
// the final slide plays the torn-photograph hand-off and then navigates to
// /jurisdictions. The executive view replaces the deck with a single
// above-the-fold grid of twelve tiles, each linking straight to its
// destination.

const HEADLINES = [
  'THE FALSE SUMMER',
  'THE COMPLIANCE STORM',
  '1,095 DAYS',
  '$20,000 PER VIOLATION',
  'A POLICY IS NOT A CONTROL',
  'THE STATE PATCHWORK',
  'THE GLOBAL PATCHWORK',
  'TRUMP EO 14409: JUNE 2, 2026',
  'EU VOTE: JUNE 16, 2026',
  'THE RTFCT DIFFERENCE',
]

// Drives the shared home-view state the way the SubBar does in the real frame.
function Harness({ view = 'deck', slide }: { view?: HomeView; slide?: number }) {
  const { setView, goToSlide } = useHomeView()
  return (
    <>
      <button type="button" onClick={() => setView(view)}>
        set view
      </button>
      <button type="button" onClick={() => goToSlide(slide ?? 0)}>
        go to slide
      </button>
    </>
  )
}

function renderHome(opts: { view?: HomeView; slide?: number } = {}) {
  const utils = render(
    <HomeViewProvider>
      <Harness {...opts} />
      <SplitSlider />
    </HomeViewProvider>,
  )
  if (opts.view) fireEvent.click(screen.getByText('set view'))
  return utils
}

describe('SplitSlider (Global Patchwork hero)', () => {
  beforeEach(() => {
    push.mockClear()
    document.body.className = ''
    jest.useFakeTimers()
  })
  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  it('renders the slider container', () => {
    const { container } = renderHome()
    expect(container.querySelector('.rfth')).toBeInTheDocument()
  })

  it('renders 11 slides with the first active by default', () => {
    const { container } = renderHome()
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides).toHaveLength(11)
    expect(container.querySelectorAll('.rfth-slide.is-active')).toHaveLength(1)
    expect(slides[0].classList.contains('is-active')).toBe(true)
  })

  it('renders the ten narrative headlines verbatim', () => {
    renderHome()
    HEADLINES.forEach((h) => expect(screen.getByText(h)).toBeInTheDocument())
  })

  it('alternates copy sides: slide 1 copy right, slide 2 copy left', () => {
    const { container } = renderHome()
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides[0].querySelector('.rfth-half-right')?.textContent).toContain('THE FALSE SUMMER')
    expect(slides[1].querySelector('.rfth-half-left')?.textContent).toContain('THE COMPLIANCE STORM')
  })

  it('jumps directly to a slide through the shared home view state', () => {
    const { container } = renderHome({ slide: 5 })
    fireEvent.click(screen.getByText('go to slide'))
    expect(container.querySelectorAll('.rfth-slide')[5].classList.contains('is-active')).toBe(true)
  })

  it('keeps the Prague frame bars present on the slider (no intro body class)', () => {
    renderHome()
    // Only the Preloader intro is frameless; the slider itself never hides bars.
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false)
  })

  it('hands off to /jurisdictions when the final slide is reached', () => {
    renderHome({ slide: 10 })
    fireEvent.click(screen.getByText('go to slide'))
    act(() => {
      jest.runOnlyPendingTimers()
    })
    expect(push).toHaveBeenCalledWith('/jurisdictions')
  })

  it('no longer renders its own chrome bars — the universal GlobalFrame bars are used instead', () => {
    const { container } = renderHome()
    expect(container.querySelector('.rfth-chrome-top')).toBeNull()
    expect(container.querySelector('.rfth-chrome-bottom')).toBeNull()
    expect(screen.queryByAltText('CIVITAS')).not.toBeInTheDocument()
  })
})

describe('SplitSlider executive view', () => {
  beforeEach(() => {
    push.mockClear()
    jest.useFakeTimers()
  })
  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  it('replaces the deck with the executive grid', () => {
    const { container } = renderHome({ view: 'executive' })
    expect(container.querySelector('.rfth')).toBeNull()
    expect(container.querySelector('.rfth-exec-grid')).toBeInTheDocument()
  })

  it('renders twelve tiles, each a link to its destination', () => {
    const { container } = renderHome({ view: 'executive' })
    const tiles = container.querySelectorAll('a.rfth-exec-card')
    expect(tiles).toHaveLength(12)
    tiles.forEach((tile) => {
      expect(tile.getAttribute('href')).toMatch(/^\//)
      expect(tile.querySelector('.rfth-exec-title')?.textContent).toBeTruthy()
    })
  })

  it('links straight to /jurisdictions and the whitepapers without walking the deck', () => {
    const { container } = renderHome({ view: 'executive' })
    const hrefs = Array.from(container.querySelectorAll('a.rfth-exec-card')).map((a) =>
      a.getAttribute('href'),
    )
    expect(hrefs).toContain('/jurisdictions')
    expect(hrefs).toContain('/resources/whitepapers')
    expect(push).not.toHaveBeenCalled()
  })

  it('fits every tile above the fold: fixed rows, no page scroll', () => {
    const { container } = renderHome({ view: 'executive' })
    const css = container.querySelector('.rfth-brief style')?.innerHTML ?? ''
    expect(container.querySelector('.rfth-brief')).toBeInTheDocument()
    // Pinned between the 96+36px top chrome and the bottom rail, under the bars.
    expect(css).toContain('.rfth-brief{position:fixed;top:132px;bottom:64px;left:0;right:0')
    expect(css).toContain('.rfth-brief{bottom:120px;}')
    expect(css).toContain('z-index:100;')
    expect(css).toContain('overflow:hidden')
    // Four columns by three rows on desktop covers all twelve tiles in one screen.
    expect(css).toContain(
      'grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr))',
    )
  })

  it('holds the detail copy and CTA in the inset glassmorphic panel', () => {
    const { container } = renderHome({ view: 'executive' })
    const firstTile = container.querySelector('a.rfth-exec-card')
    const glass = firstTile?.querySelector('.rfth-exec-glass')
    expect(glass?.textContent).toContain('Organizations think they have time.')
    expect(glass?.querySelector('.rfth-exec-go')?.textContent).toBe('REVIEW MATRIX')
    const css = container.querySelector('.rfth-brief style')?.innerHTML ?? ''
    // Panel is inset from the card edge and blurs the imagery behind it.
    expect(css).toContain('.rfth-exec-glass{position:absolute;inset:10px')
    expect(css).toContain('backdrop-filter:blur(12px)')
  })

  it('mixes text-first and image-first cards, every tile carrying imagery', () => {
    const { container } = renderHome({ view: 'executive' })
    const tiles = Array.from(container.querySelectorAll('a.rfth-exec-card'))
    const textFirst = tiles.filter((t) => t.classList.contains('rfth-exec-text-first'))
    const imageFirst = tiles.filter((t) => t.classList.contains('rfth-exec-image-first'))
    expect(textFirst.length).toBeGreaterThan(0)
    expect(imageFirst.length).toBeGreaterThan(0)
    expect(textFirst.length + imageFirst.length).toBe(12)
    tiles.forEach((tile) => {
      expect(tile.querySelector('.rfth-exec-art img')).toBeInTheDocument()
    })
  })

  it('renders the copy up front on text-first cards only', () => {
    const { container } = renderHome({ view: 'executive' })
    const textFirst = container.querySelector('a.rfth-exec-text-first')
    const imageFirst = container.querySelector('a.rfth-exec-image-first')
    expect(textFirst?.querySelector('.rfth-exec-face .rfth-exec-body')).toBeInTheDocument()
    expect(imageFirst?.querySelector('.rfth-exec-face .rfth-exec-body')).toBeNull()
    const css = container.querySelector('.rfth-brief style')?.innerHTML ?? ''
    // Text-first art stays hidden until hover; image-first art is there at rest.
    expect(css).toContain(
      '.rfth-exec-text-first .rfth-exec-art img,.rfth-exec-text-first .rfth-exec-art-fallback{opacity:0;}',
    )
    expect(css).toContain(
      '.rfth-exec-image-first .rfth-exec-art img,.rfth-exec-image-first .rfth-exec-art-fallback{opacity:1;}',
    )
  })
})
