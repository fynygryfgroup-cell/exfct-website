import React from 'react'
import { HomeViewProvider } from '@/components/HomeViewContext'
import { render, screen, fireEvent, act } from '@testing-library/react'
import SplitSlider from '@/components/SplitSlider'

// The slider uses the App Router for the silent /jurisdictions hand-off.
const push = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}))

// Global Patchwork split-slider hero — ten narrative slides plus a final
// jurisdictions slide. One slide is active at a time via absolute containment
// + crossfade; the rail exposes prev/next arrows, one 01/11 counter and eleven
// dots. Reaching the final slide plays the torn-photograph hand-off and then
// navigates to /jurisdictions.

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
    const { container } = render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    expect(container.querySelector('.rfth')).toBeInTheDocument()
  })

  it('renders 11 slides with the first active by default', () => {
    const { container } = render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides).toHaveLength(11)
    expect(container.querySelectorAll('.rfth-slide.is-active')).toHaveLength(1)
    expect(slides[0].classList.contains('is-active')).toBe(true)
  })

  it('renders the ten narrative headlines verbatim', () => {
    render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    HEADLINES.forEach((h) => expect(screen.getByText(h)).toBeInTheDocument())
  })

  it('renders 11 navigation dots with the first current', () => {
    const { container } = render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    const dots = container.querySelectorAll('.rfth-dot')
    expect(dots).toHaveLength(11)
    expect(dots[0].getAttribute('aria-current')).toBe('true')
  })

  it('shows a single fixed counter starting at 01 / 11', () => {
    const { container } = render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    const counters = container.querySelectorAll('.rfth-counter')
    expect(counters).toHaveLength(1)
    expect(counters[0].textContent?.replace(/\s+/g, ' ').trim()).toBe('01 / 11')
  })

  it('exposes previous and next arrows, with previous disabled on slide 1', () => {
    render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeEnabled()
  })

  it('alternates copy sides: slide 1 copy left, slide 2 copy right', () => {
    const { container } = render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides[0].querySelector('.rfth-half-left')?.textContent).toContain('THE FALSE SUMMER')
    expect(slides[1].querySelector('.rfth-half-right')?.textContent).toContain('THE COMPLIANCE STORM')
  })

  it('jumps directly to a slide via its dot', () => {
    const { container } = render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    fireEvent.click(container.querySelectorAll('.rfth-dot')[5])
    expect(container.querySelectorAll('.rfth-slide')[5].classList.contains('is-active')).toBe(true)
  })

  it('keeps the Prague frame bars present on the slider (no intro body class)', () => {
    render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    // Only the Preloader intro is frameless; the slider itself never hides bars.
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false)
  })

  it('hands off to /jurisdictions when the final slide is reached', () => {
    const { container } = render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    const dots = container.querySelectorAll('.rfth-dot')
    fireEvent.click(dots[dots.length - 1])
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false)
    act(() => {
      jest.runOnlyPendingTimers()
    })
    expect(push).toHaveBeenCalledWith('/jurisdictions')
  })

  it('no longer renders its own chrome bars — the universal GlobalFrame bars are used instead', () => {
    const { container } = render(<HomeViewProvider><SplitSlider /> </HomeViewProvider>)
    expect(container.querySelector('.rfth-chrome-top')).toBeNull()
    expect(container.querySelector('.rfth-chrome-bottom')).toBeNull()
    expect(screen.queryByAltText('CIVITAS')).not.toBeInTheDocument()
  })
})
