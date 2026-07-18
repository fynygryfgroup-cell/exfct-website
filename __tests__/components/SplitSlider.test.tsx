import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import SplitSlider from '@/components/SplitSlider'

// The slider uses the App Router for the §3 hand-off navigation.
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}))

// Global Patchwork hero — 11 slides (10 narrative + 1 Jurisdictions transition).
// The slider is JS state-driven: one slide is active at a time, copy and imagery
// alternate sides each transition, and the rail exposes prev/next arrows + dots.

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
  // Final slide is now the jurisdictions hero itself (sentence-case headline).
  'Explore the Jurisdictions',
]

describe('SplitSlider (Global Patchwork hero)', () => {
  it('renders the slider container', () => {
    const { container } = render(<SplitSlider />)
    expect(container.querySelector('.rfth')).toBeInTheDocument()
  })

  it('renders 11 slides with the first active by default', () => {
    const { container } = render(<SplitSlider />)
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides).toHaveLength(11)
    const active = container.querySelectorAll('.rfth-slide.is-active')
    expect(active).toHaveLength(1)
    expect(slides[0].classList.contains('is-active')).toBe(true)
  })

  it('renders all 11 spec headlines', () => {
    render(<SplitSlider />)
    HEADLINES.forEach((h) => expect(screen.getByText(h)).toBeInTheDocument())
  })

  it('renders 11 navigation dots labelled per slide', () => {
    const { container } = render(<SplitSlider />)
    const dots = container.querySelectorAll('.rfth-dot')
    expect(dots).toHaveLength(11)
    expect(dots[0].getAttribute('aria-current')).toBe('true')
  })

  it('shows a counter starting at 01 / 11', () => {
    const { container } = render(<SplitSlider />)
    const counter = container.querySelector('.rfth-counter')
    expect(counter?.textContent?.replace(/\s+/g, ' ').trim()).toBe('01 / 11')
  })

  it('alternates copy sides: slide 1 copy left, slide 2 copy right', () => {
    const { container } = render(<SplitSlider />)
    const slides = container.querySelectorAll('.rfth-slide')
    const s1Left = slides[0].querySelector('.rfth-half-left')
    const s2Right = slides[1].querySelector('.rfth-half-right')
    expect(s1Left?.textContent).toContain('THE FALSE SUMMER')
    expect(s2Right?.textContent).toContain('THE COMPLIANCE STORM')
  })

  it('disables the prev arrow on the first slide and advances with next', () => {
    const { container } = render(<SplitSlider />)
    const prev = screen.getByLabelText('Previous slide') as HTMLButtonElement
    const next = screen.getByLabelText('Next slide') as HTMLButtonElement
    expect(prev.disabled).toBe(true)
    expect(next.disabled).toBe(false)
    fireEvent.click(next)
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides[1].classList.contains('is-active')).toBe(true)
    expect((screen.getByLabelText('Previous slide') as HTMLButtonElement).disabled).toBe(false)
  })

  it('jumps directly to a slide via its dot', () => {
    const { container } = render(<SplitSlider />)
    const dots = container.querySelectorAll('.rfth-dot')
    fireEvent.click(dots[6])
    const slides = container.querySelectorAll('.rfth-slide')
    expect(slides[6].classList.contains('is-active')).toBe(true)
  })

  it('plays the jurisdictions torn-photo hand-off when the final slide is reached', () => {
    const { container } = render(<SplitSlider />)
    // No hand-off overlay until the final slide is active.
    expect(container.querySelector('.rft-ho')).toBeNull()
    const dots = container.querySelectorAll('.rfth-dot')
    fireEvent.click(dots[dots.length - 1])
    // Reaching the last slide auto-starts the split hand-off to /jurisdictions.
    expect(container.querySelector('.rft-ho')).toBeInTheDocument()
  })

  it('no longer renders its own chrome bars — the universal GlobalFrame bars are used instead', () => {
    const { container } = render(<SplitSlider />)
    expect(container.querySelector('.rfth-chrome-top')).toBeNull()
    expect(container.querySelector('.rfth-chrome-bottom')).toBeNull()
    expect(screen.queryByAltText('CIVITAS')).not.toBeInTheDocument()
  })
})
