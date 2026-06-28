import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import SplitSlider from '@/components/SplitSlider';

jest.mock('next/navigation', () => require('@/__mocks__/next/navigation'));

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
    // 9 slides, displayed as '09'
    expect(screen.getByText('09')).toBeInTheDocument();
  });

  it('renders 9 navigation dots', () => {
    render(<SplitSlider />);
    const buttons = screen.getAllByRole('button', { name: /Go to slide/i });
    expect(buttons).toHaveLength(9);
  });

  it('renders interior navigation items', () => {
    render(<SplitSlider />);
    const interiorButtons = screen.getAllByRole('button', { name: /Go to .* page/i });
    expect(interiorButtons).toHaveLength(5);
  });

  it('renders the first slide text content', () => {
    render(<SplitSlider />);
    expect(screen.getByText('THE COMPLIANCE STORM')).toBeInTheDocument();
    expect(screen.getByText('This Is Not a Single Deadline.')).toBeInTheDocument();
  });

  it('renders CTA link for the active slide', () => {
    render(<SplitSlider />);
    expect(screen.getByText('Map Your Exposure')).toBeInTheDocument();
  });

  it('navigates to next slide via keyboard ArrowDown', () => {
    render(<SplitSlider />);
    act(() => {
      fireEvent.keyDown(window, { key: 'ArrowDown' });
    });
    act(() => { jest.advanceTimersByTime(1000); });
    expect(screen.getByText('02')).toBeInTheDocument();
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
    // Navigate to slide 2
    act(() => { fireEvent.keyDown(window, { key: 'ArrowDown' }); });
    act(() => { jest.advanceTimersByTime(1000); });
    // Slide 2 label should be visible (THE PARADIGM)
    expect(screen.getByText('THE PARADIGM')).toBeInTheDocument();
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
