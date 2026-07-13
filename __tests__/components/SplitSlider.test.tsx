import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import SplitSlider from '@/components/SplitSlider';

jest.mock('next/navigation');

describe('SplitSlider', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    jest.useRealTimers();
    window.history.replaceState(null, '', '/');
  });

  const allDots = () => screen.getAllByRole('button', { name: /Go to (slide|final)/i });

  it('renders the slider container', () => {
    const { container } = render(<SplitSlider />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders the initial slide counter showing 01', () => {
    render(<SplitSlider />);
    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('renders the total slide count including the bridge slide', () => {
    render(<SplitSlider />);
    // 8 narrative slides + 1 bridge slide, displayed as '09'
    expect(screen.getByText('09')).toBeInTheDocument();
  });

  it('renders 9 navigation dots (8 narrative + 1 bridge)', () => {
    render(<SplitSlider />);
    expect(allDots()).toHaveLength(9);
  });

  it('renders the bridge slide product hero content in the slider', () => {
    render(<SplitSlider />);
    expect(screen.getByText('Sovereign Infrastructure for Regulated AI.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore the Architecture/i })).toHaveAttribute('href', '/architecture');
    expect(screen.getByRole('button', { name: /Enter the Platform/i })).toBeInTheDocument();
  });

  it('routes PRODUCT directly to the product page', () => {
    render(<SplitSlider />);
    const product = screen.getByLabelText(/Go to product page/i);
    expect(product).toHaveAttribute('href', '/product');
    expect(product).toHaveTextContent('PRODUCT »');
  });

  it('opens the access overlay from the LOGIN button', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.click(screen.getByLabelText(/Open navigation menu/i)); });
    ['LOGIN', 'APPLY', 'CONTACT', 'VERTICALS'].forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    });
    expect(screen.queryByRole('link', { name: 'DEMO' })).not.toBeInTheDocument();
  });

  it('renders the first slide text content', () => {
    render(<SplitSlider />);
    expect(screen.getByText('THE PARADIGM')).toBeInTheDocument();
    expect(screen.getByText('The era of aspirational governance is over.')).toBeInTheDocument();
  });

  it('renders CTA link for the active slide', () => {
    render(<SplitSlider />);
    expect(screen.getByText('UNDERSTAND THE RISK')).toBeInTheDocument();
  });

  it('includes the EU AI Act (Global Standard) slide', () => {
    render(<SplitSlider />);
    expect(screen.getByText('THE GLOBAL STANDARD')).toBeInTheDocument();
    expect(screen.getByText(/The EU AI Act isn't just European/)).toBeInTheDocument();
  });

  it('does not include the dogfooding slide', () => {
    render(<SplitSlider />);
    expect(screen.queryByText('INTERNAL DOGFOODING')).not.toBeInTheDocument();
  });

  it('navigates to next slide via keyboard ArrowDown', () => {
    render(<SplitSlider />);
    expect(screen.getByLabelText('Slide 1 of 9')).toBeInTheDocument();
    act(() => {
      fireEvent.keyDown(window, { key: 'ArrowDown' });
    });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('02')).toBeInTheDocument();
    expect(screen.getByLabelText('Slide 2 of 9')).toBeInTheDocument();
  });

  it('navigates to previous slide via keyboard ArrowUp', () => {
    render(<SplitSlider />);
    // Go to slide 2 first
    act(() => { fireEvent.keyDown(window, { key: 'ArrowDown' }); });
    act(() => { jest.advanceTimersByTime(1000); });
    // Now go back
    act(() => { fireEvent.keyDown(window, { key: 'ArrowUp' }); });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('does not go below slide 1', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.keyDown(window, { key: 'ArrowUp' }); });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('navigates via dot click', () => {
    render(<SplitSlider />);
    const dots = allDots();
    act(() => { fireEvent.click(dots[2]); });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('03')).toBeInTheDocument();
  });

  it('renders slide content for each navigated slide', () => {
    render(<SplitSlider />);
    // Frame 1 (index 0) is THE PARADIGM; ArrowDown advances to frame 2 (index 1) = THE COVERAGE STORM.
    expect(screen.getByText('01')).toBeInTheDocument();
    act(() => { fireEvent.keyDown(window, { key: 'ArrowDown' }); });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('02')).toBeInTheDocument();
    // All labels render in the DOM (translated off-screen); assert the storm frame's label exists.
    expect(screen.getByText('THE COVERAGE STORM')).toBeInTheDocument();
  });

  it('handles touch navigation', () => {
    const { container } = render(<SplitSlider />);
    const slider = container.firstChild as HTMLElement;

    act(() => {
      fireEvent.touchStart(slider, { touches: [{ clientY: 300 }] });
      fireEvent.touchEnd(slider, { changedTouches: [{ clientY: 200 }] });
    });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('02')).toBeInTheDocument();
  });

  it('ignores small touch movements', () => {
    const { container } = render(<SplitSlider />);
    const slider = container.firstChild as HTMLElement;

    act(() => {
      fireEvent.touchStart(slider, { touches: [{ clientY: 300 }] });
      fireEvent.touchEnd(slider, { changedTouches: [{ clientY: 280 }] });
    });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('quietly converts to the product surface when advancing past the final slide', () => {
    render(<SplitSlider />);
    // Jump to the bridge (final) slide, then advance forward.
    act(() => { fireEvent.click(allDots()[8]); });
    act(() => { jest.advanceTimersByTime(1000); });
    act(() => { fireEvent.keyDown(window, { key: 'ArrowDown' }); });
    act(() => { jest.advanceTimersByTime(1000); });

    // URL updated to /product without a reload, product content phased in.
    expect(window.location.pathname).toBe('/product');
    expect(screen.getByText('Verified Ledger Technology.')).toBeInTheDocument();
    // Left tiered nav is present (Sovereign Vault only appears in the nav).
    expect(screen.getByRole('link', { name: /Sovereign Vault/i })).toBeInTheDocument();
  });

  it('does NOT loop back to slide 1 from the final slide', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.click(allDots()[8]); });
    act(() => { jest.advanceTimersByTime(1000); });
    act(() => { fireEvent.keyDown(window, { key: 'ArrowDown' }); });
    act(() => { jest.advanceTimersByTime(1000); });
    // Converted rather than looped: product content shown, not slide 1's paradigm.
    expect(window.location.pathname).toBe('/product');
    expect(screen.getByText('Verified Ledger Technology.')).toBeInTheDocument();
  });

  it('converts when clicking the Enter the Platform CTA', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.click(screen.getByRole('button', { name: /Enter the Platform/i })); });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(window.location.pathname).toBe('/product');
    expect(screen.getByText('Verified Ledger Technology.')).toBeInTheDocument();
  });

  it('returns to the slider at the final slide on back navigation', () => {
    render(<SplitSlider />);
    act(() => { fireEvent.click(screen.getByRole('button', { name: /Enter the Platform/i })); });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(window.location.pathname).toBe('/product');

    // Simulate the browser back button returning to '/'.
    act(() => {
      window.history.replaceState(null, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    act(() => { jest.advanceTimersByTime(1000); });

    // Product surface removed; slider restored at the final (9th) slide.
    expect(screen.queryByText('Verified Ledger Technology.')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Slide 9 of 9')).toBeInTheDocument();
  });
});
