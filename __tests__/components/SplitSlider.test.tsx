import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import SplitSlider from '@/components/SplitSlider';

jest.mock('next/navigation');

describe('SplitSlider', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders the slider container', () => {
    const { container } = render(<SplitSlider />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders the initial slide counter showing 01', () => {
    render(<SplitSlider />);
    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('renders the total slide count', () => {
    render(<SplitSlider />);
    // 8 slides, displayed as '08'
    expect(screen.getByText('08')).toBeInTheDocument();
  });

  it('renders 8 navigation dots', () => {
    render(<SplitSlider />);
    const buttons = screen.getAllByRole('button', { name: /Go to slide/i });
    expect(buttons).toHaveLength(8);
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
    ['LOGIN', 'DEMO', 'APPLY', 'CONTACT', 'VERTICALS'].forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    });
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
    expect(screen.getByLabelText('Slide 1 of 8')).toBeInTheDocument();
    act(() => {
      fireEvent.keyDown(window, { key: 'ArrowDown' });
    });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('02')).toBeInTheDocument();
    expect(screen.getByLabelText('Slide 2 of 8')).toBeInTheDocument();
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
    const dots = screen.getAllByRole('button', { name: /Go to slide/i });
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
});
