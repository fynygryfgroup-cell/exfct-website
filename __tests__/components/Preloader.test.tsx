import React from 'react';
import { render, screen, act } from '@testing-library/react';
import Preloader from '@/components/Preloader';

jest.useFakeTimers();

describe('Preloader', () => {
  afterEach(() => {
    jest.clearAllTimers();
  });

  it('renders all five RTFCT letters', () => {
    render(<Preloader />);
    expect(screen.getByText('R')).toBeInTheDocument();
    // T appears twice in RTFCT
    const tLetters = screen.getAllByText('T');
    expect(tLetters).toHaveLength(2);
    expect(screen.getByText('F')).toBeInTheDocument();
    expect(screen.getByText('C')).toBeInTheDocument();
  });

  it('initially renders letters then lights first letter immediately', () => {
    render(<Preloader />);
    // First letter (R) lights up at 0ms via setTimeout(..., 0)
    act(() => { jest.advanceTimersByTime(0); });
    const r = screen.getByText('R');
    // R (index 0) should be lit since setTimeout fires at 0ms
    expect(r.style.color).toBe('rgb(255, 255, 255)');
  });

  it('progressively lights up letters over time', () => {
    render(<Preloader />);

    // Fire the 0ms timeout first
    act(() => { jest.advanceTimersByTime(0); });

    // After 130ms, second letter (T, index 1) should light up
    act(() => { jest.advanceTimersByTime(130); });
    const tLetters = screen.getAllByText('T');
    expect(tLetters[0].style.color).toBe('rgb(255, 255, 255)');

    // After another 130ms (260ms total), F (index 2) should light up
    act(() => { jest.advanceTimersByTime(130); });
    const f = screen.getByText('F');
    expect(f.style.color).toBe('rgb(255, 255, 255)');
  });

  it('calls onComplete after animation finishes', () => {
    const onComplete = jest.fn();
    render(<Preloader onComplete={onComplete} />);

    // Total time: 5 letters * 130ms + 500ms hold + 700ms exit = 1850ms
    act(() => { jest.advanceTimersByTime(2000); });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('does not call onComplete before animation completes', () => {
    const onComplete = jest.fn();
    render(<Preloader onComplete={onComplete} />);

    // Only advance through the letter animation (650ms), not the hold+exit
    act(() => { jest.advanceTimersByTime(650); });
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('applies exit transform after hold period', () => {
    const { container } = render(<Preloader />);
    const wrapper = container.firstChild as HTMLElement;

    // Initially no exit transform
    expect(wrapper.style.transform).toBe('translateY(0)');

    // After letters + hold = 5*130 + 500 = 1150ms
    act(() => { jest.advanceTimersByTime(1200); });
    expect(wrapper.style.transform).toBe('translateY(-100%)');
  });

  it('works without onComplete callback', () => {
    render(<Preloader />);
    // Should not throw
    act(() => { jest.advanceTimersByTime(2000); });
  });

  it('hides the Prague frame bars during the intro, then releases them on exit', () => {
    render(<Preloader />);
    // Intro holds the screen: bars are hidden via the body class.
    expect(document.body.classList.contains('rft-hero-intro')).toBe(true);
    // After letters + hold, the intro lifts and the frame is released.
    act(() => { jest.advanceTimersByTime(1200); });
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false);
  });

  it('removes the intro body class on unmount', () => {
    const { unmount } = render(<Preloader />);
    expect(document.body.classList.contains('rft-hero-intro')).toBe(true);
    unmount();
    expect(document.body.classList.contains('rft-hero-intro')).toBe(false);
  });

  it('cleans up timers on unmount', () => {
    const onComplete = jest.fn();
    const { unmount } = render(<Preloader onComplete={onComplete} />);
    unmount();
    act(() => { jest.advanceTimersByTime(5000); });
    expect(onComplete).not.toHaveBeenCalled();
  });
});
