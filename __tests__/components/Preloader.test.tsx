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

    // 3 sweeps (830ms each, last without gap) + 500ms hold + 700ms exit = 3510ms
    act(() => { jest.advanceTimersByTime(3600); });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('does not call onComplete before animation completes', () => {
    const onComplete = jest.fn();
    render(<Preloader onComplete={onComplete} />);

    // Only advance through the three letter sweeps, not the hold+exit
    act(() => { jest.advanceTimersByTime(2310); });
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('applies exit transform after hold period', () => {
    const { container } = render(<Preloader />);
    const wrapper = container.firstChild as HTMLElement;

    // Initially no exit transform
    expect(wrapper.style.transform).toBe('translateY(0)');

    // After three sweeps + hold = 2*830 + 650 + 500 = 2810ms
    act(() => { jest.advanceTimersByTime(2900); });
    expect(wrapper.style.transform).toBe('translateY(-100%)');
  });

  it('works without onComplete callback', () => {
    render(<Preloader />);
    // Should not throw
    act(() => { jest.advanceTimersByTime(3600); });
  });

  it('writes RTFCT across the screen three times before lifting', () => {
    render(<Preloader />);
    const r = screen.getByText('R');
    // Sweep 1 completes with every letter lit.
    act(() => { jest.advanceTimersByTime(650); });
    expect(screen.getAllByText('T')[1].style.color).toBe('rgb(255, 255, 255)');
    // Sweep 2 resets to void and writes again.
    act(() => { jest.advanceTimersByTime(90); });
    expect(r.style.color).toBe('rgb(5, 5, 5)');
    act(() => { jest.advanceTimersByTime(620); });
    expect(screen.getAllByText('T')[1].style.color).toBe('rgb(255, 255, 255)');
    // Sweep 3 resets once more.
    act(() => { jest.advanceTimersByTime(220); });
    expect(r.style.color).toBe('rgb(5, 5, 5)');
  });

  it('hides the Prague frame bars during the intro, then releases them on exit', () => {
    render(<Preloader />);
    // Intro holds the screen: bars are hidden via the body class.
    expect(document.body.classList.contains('rft-hero-intro')).toBe(true);
    // After three sweeps + hold, the intro lifts and the frame is released.
    act(() => { jest.advanceTimersByTime(2900); });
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
