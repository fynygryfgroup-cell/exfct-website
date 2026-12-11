import React from 'react'
import { render, act } from '@testing-library/react'
import JurisdictionsHandoff from '@/components/JurisdictionsHandoff'

// The hand-off overlay must never cover the universal Prague bars: it is inset
// to the reserved rails and sub-nav bars (132px top, 100/156px bottom) and sits below the bars'
// z-index (120), so the chrome stays visible and unmoved during the transition.
describe('JurisdictionsHandoff', () => {
  beforeEach(() => jest.useFakeTimers())
  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
  })

  const css = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('style'))
      .map((s) => s.innerHTML)
      .join('\n')

  it('renders both panels and the center divider', () => {
    const { container } = render(<JurisdictionsHandoff onComplete={jest.fn()} />)
    expect(container.querySelector('.rft-ho-left')).toBeInTheDocument()
    expect(container.querySelector('.rft-ho-right')).toBeInTheDocument()
    expect(container.querySelector('.rft-ho-divider')).toBeInTheDocument()
  })

  it('insets the overlay to the reserved Prague rails instead of covering the viewport', () => {
    const { container } = render(<JurisdictionsHandoff onComplete={jest.fn()} />)
    const sheet = css(container)
    expect(sheet).toContain('.rft-ho{position:fixed;top:132px;bottom:100px;left:0;right:0;')
    expect(sheet).toContain('@media (min-width:1024px){.rft-ho{bottom:156px;}}')
    expect(sheet).not.toContain('.rft-ho{position:fixed;inset:0;')
  })

  it('stacks below the fixed bars (z-index 120) so the chrome stays visible', () => {
    const { container } = render(<JurisdictionsHandoff onComplete={jest.fn()} />)
    const zIndex = css(container).match(/\.rft-ho\{[^}]*z-index:(\d+)/)?.[1]
    expect(Number(zIndex)).toBeLessThan(120)
  })

  it('animates the panels within the overlay, not the full viewport height', () => {
    const { container } = render(<JurisdictionsHandoff onComplete={jest.fn()} />)
    const sheet = css(container)
    expect(sheet).toContain('translateY(100%)')
    expect(sheet).toContain('translateY(-100%)')
    expect(sheet).not.toContain('translateY(100vh)')
  })

  it('advances to the merge phase and then completes', () => {
    const onComplete = jest.fn()
    const { container } = render(<JurisdictionsHandoff onComplete={onComplete} />)
    expect(container.querySelector('.rft-ho')?.getAttribute('data-phase')).toBe('enter')
    act(() => { jest.advanceTimersByTime(800) })
    expect(container.querySelector('.rft-ho')?.getAttribute('data-phase')).toBe('merge')
    expect(onComplete).not.toHaveBeenCalled()
    act(() => { jest.advanceTimersByTime(700) })
    expect(onComplete).toHaveBeenCalledTimes(1)
  })
})
