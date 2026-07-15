import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import SplitSlider from '@/components/SplitSlider';

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

describe('SplitSlider (RFT-156 9-Sovereign hero)', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockPush.mockClear();
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const allDots = () => screen.getAllByRole('button', { name: /Go to slide/i });

  it('renders the slider container', () => {
    const { container } = render(<SplitSlider />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders the initial slide counter showing 01 of 09', () => {
    render(<SplitSlider />);
    expect(screen.getByLabelText('Slide 1 of 9')).toBeInTheDocument();
  });

  it('renders 9 navigation dots', () => {
    render(<SplitSlider />);
    expect(allDots()).toHaveLength(9);
  });

  it('renders all 9 spec headlines', () => {
    render(<SplitSlider />);
    [
      'THE REGULATORY THEATRE',
      'EU VOTE: JUNE 16, 2026',
      'TRUMP EO 14409: JUNE 2, 2026',
      'THE STATE PATCHWORK',
      '€35 MILLION OR 7%',
      '$20,000 PER VIOLATION',
      '1,095 DAYS',
      'A POLICY IS NOT A CONTROL',
      'RTFCT',
    ].forEach((h) => expect(screen.getByText(h)).toBeInTheDocument());
  });

  it('renders the slide 1 subhead', () => {
    render(<SplitSlider />);
    expect(
      screen.getByText('Ambiguity is not a bug. It is a feature of the political process.')
    ).toBeInTheDocument();
  });

  it('drops all legacy narrative slides', () => {
    render(<SplitSlider />);
    expect(screen.queryByText('THE PARADIGM')).not.toBeInTheDocument();
    expect(screen.queryByText('SIDECAR CAPTURE')).not.toBeInTheDocument();
    expect(screen.queryByText('THE COVERAGE STORM')).not.toBeInTheDocument();
  });

  it('navigates forward via keyboard ArrowDown', () => {
    render(<SplitSlider />);
    expect(screen.getByLabelText('Slide 1 of 9')).toBeInTheDocument();
    act(() => { fireEvent.keyDown(window, { key: 'ArrowDown' }); });
    act(() => { jest.advanceTimersByTime(1200); });
    expect(screen.getByLabelText('Slide 2 of 9')).toBeInTheDocument();
  });

  it('navigates backward via keyboard ArrowUp', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.keyDown(window, { key: 'ArrowDown' }); });
    act(() => { jest.advanceTimersByTime(1200); });
    act(() => { fireEvent.keyDown(window, { key: 'ArrowUp' }); });
    act(() => { jest.advanceTimersByTime(1200); });
    expect(screen.getByLabelText('Slide 1 of 9')).toBeInTheDocument();
  });

  it('does not go below slide 1', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.keyDown(window, { key: 'ArrowUp' }); });
    act(() => { jest.advanceTimersByTime(1200); });
    expect(screen.getByLabelText('Slide 1 of 9')).toBeInTheDocument();
  });

  it('does not advance past the final slide (no loop)', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.click(allDots()[8]); });
    act(() => { jest.advanceTimersByTime(1200); });
    expect(screen.getByLabelText('Slide 9 of 9')).toBeInTheDocument();
    act(() => { fireEvent.keyDown(window, { key: 'ArrowDown' }); });
    act(() => { jest.advanceTimersByTime(1200); });
    expect(screen.getByLabelText('Slide 9 of 9')).toBeInTheDocument();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('navigates via dot click', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.click(allDots()[2]); });
    act(() => { jest.advanceTimersByTime(1200); });
    expect(screen.getByLabelText('Slide 3 of 9')).toBeInTheDocument();
  });

  it('handles touch navigation', () => {
    const { container } = render(<SplitSlider />);
    const slider = container.firstChild as HTMLElement;
    act(() => {
      fireEvent.touchStart(slider, { touches: [{ clientY: 300 }] });
      fireEvent.touchEnd(slider, { changedTouches: [{ clientY: 200 }] });
    });
    act(() => { jest.advanceTimersByTime(1200); });
    expect(screen.getByLabelText('Slide 2 of 9')).toBeInTheDocument();
  });

  it('ignores small touch movements', () => {
    const { container } = render(<SplitSlider />);
    const slider = container.firstChild as HTMLElement;
    act(() => {
      fireEvent.touchStart(slider, { touches: [{ clientY: 300 }] });
      fireEvent.touchEnd(slider, { changedTouches: [{ clientY: 280 }] });
    });
    act(() => { jest.advanceTimersByTime(1200); });
    expect(screen.getByLabelText('Slide 1 of 9')).toBeInTheDocument();
  });

  it('slide 9 CTA hard-cuts to /product (no history.pushState)', () => {
    render(<SplitSlider />);
    const cta = screen.getByRole('button', { name: /ENTER THE ARCHITECTURE/i });
    act(() => { fireEvent.click(cta); });
    act(() => { jest.advanceTimersByTime(500); });
    expect(mockPush).toHaveBeenCalledWith('/product');
    // Hard cut: the URL is not mutated via pushState by the slider itself.
    expect(window.location.pathname).toBe('/');
  });

  it('opens the navigation menu', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.click(screen.getByLabelText(/Open navigation menu/i)); });
    ['PRODUCT', 'LOGIN', 'APPLY', 'CONTACT', 'VERTICALS'].forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    });
  });
});
