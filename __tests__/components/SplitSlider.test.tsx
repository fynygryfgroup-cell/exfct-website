import React from 'react'
import { render, screen, fireEvent, act } from '@testing-library/react'
import SplitSlider from '@/components/SplitSlider'

// The slider uses the App Router to navigate to /product on the final slide.
const push = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}))

// Sovereign split-slider hero (RFT-158) — nine JS state-driven slides. One slide
// is active at a time via absolute containment + opacity crossfade (no scroll
// hijack). The rail exposes one 01/09 counter, nine dots, and PRODUCT/BYPASS
// buttons. Slide 9 (INTERCEPTOR) dissolves to /product.

const HEADLINES = [
  'STRUCTURAL COMPLIANCE INFRASTRUCTURE',
  'FINANCIAL VERTICAL LAYER',
  'HEALTHCARE VERTICAL LAYER',
  'LEGAL VERTICAL LAYER',
  'GOVERNMENT VERTICAL LAYER',
  'THE PROBLEM',
  'REGULATORY THEATRE',
  'COST OF INACTION',
  'INTERCEPTOR',
]

describe('SplitSlider (Sovereign hero)', () => {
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
    const { container } = render(<SplitSlider />)
    expect(container.querySelector('.rfth')).toBeInTheDocument()
  })

  it('renders 9 slides with the first active by default', () => {
    const { container } = render(<SplitSlider />)
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides).toHaveLength(9)
    const activeSlides = container.querySelectorAll('.rfth-slide.is-active')
    expect(activeSlides).toHaveLength(1)
    expect(slides[0].classList.contains('is-active')).toBe(true)
  })

  it('renders all 9 spec headlines verbatim', () => {
    render(<SplitSlider />)
    HEADLINES.forEach((h) => expect(screen.getByText(h)).toBeInTheDocument())
  })

  it('renders 9 navigation dots with the first current', () => {
    const { container } = render(<SplitSlider />)
    const dots = container.querySelectorAll('.rfth-dot')
    expect(dots).toHaveLength(9)
    expect(dots[0].getAttribute('aria-current')).toBe('true')
  })

  it('shows a single fixed counter starting at 01 / 09', () => {
    const { container } = render(<SplitSlider />)
    const counters = container.querySelectorAll('.rfth-counter')
    expect(counters).toHaveLength(1)
    expect(counters[0].textContent?.replace(/\s+/g, ' ').trim()).toBe('01 / 09')
  })

  it('exposes PRODUCT and BYPASS buttons', () => {
    render(<SplitSlider />)
    expect(screen.getByRole('button', { name: 'Product' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Bypass' })).toBeInTheDocument()
  })

  it('alternates copy sides: slide 1 copy left, slide 2 copy right', () => {
    const { container } = render(<SplitSlider />)
    const slides = container.querySelectorAll('.rfth-slide')
    const s1Left = slides[0].querySelector('.rfth-half-left')
    const s2Right = slides[1].querySelector('.rfth-half-right')
    expect(s1Left?.textContent).toContain('STRUCTURAL COMPLIANCE INFRASTRUCTURE')
    expect(s2Right?.textContent).toContain('FINANCIAL VERTICAL LAYER')
  })

  it('jumps directly to a slide via its dot (no scroll hijack)', () => {
    const { container } = render(<SplitSlider />)
    const dots = container.querySelectorAll('.rfth-dot')
    fireEvent.click(dots[5])
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides[5].classList.contains('is-active')).toBe(true)
  })

  it('does NOT hide the universal frame bars — the slider renders within the rails (NVC-001)', () => {
    render(<SplitSlider />)
    // Only the intro animation (Preloader) is frameless; the slider keeps the
    // Prague top/bottom rails, so it must never set the intro body class.
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false)
  })

  it('dissolves to /product when the final slide is reached', () => {
    const { container } = render(<SplitSlider />)
    const dots = container.querySelectorAll('.rfth-dot')
    fireEvent.click(dots[dots.length - 1])
    // Dissolve overlay engages; the bars stay put throughout the hand-off.
    expect(container.querySelector('.rfth-dissolve')?.classList.contains('is-on')).toBe(true)
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false)
    // After the dissolve completes it navigates to /product.
    act(() => {
      jest.runOnlyPendingTimers()
    })
    expect(push).toHaveBeenCalledWith('/product')
  })

  it('navigates to /product from the PRODUCT button', () => {
    render(<SplitSlider />)
    fireEvent.click(screen.getByRole('button', { name: 'Product' }))
    act(() => {
      jest.runOnlyPendingTimers()
    })
    expect(push).toHaveBeenCalledWith('/product')
  })

  it('no longer renders its own chrome bars — the universal GlobalFrame bars are used instead', () => {
    const { container } = render(<SplitSlider />)
    expect(container.querySelector('.rfth-chrome-top')).toBeNull()
    expect(container.querySelector('.rfth-chrome-bottom')).toBeNull()
    expect(screen.queryByAltText('CIVITAS')).not.toBeInTheDocument()
  })
})
