import React from 'react';
import { render, screen } from '@testing-library/react';
import SplitSlider from '@/components/SplitSlider';

// RFT-156 / RFT-157 hero fix — the slider is now pure CSS: nine radio inputs
// drive single-slide containment via the :checked sibling selector, with no
// wheel/keyboard/touch hijacking and no router-driven transitions. These tests
// assert the server-rendered structure that makes containment work without JS.

describe('SplitSlider (9-Sovereign hero — pure-CSS containment)', () => {
  const radios = () => screen.getAllByRole('radio');

  it('renders the slider container', () => {
    const { container } = render(<SplitSlider />);
    expect(container.querySelector('.rfth')).toBeInTheDocument();
  });

  it('renders 9 radio inputs in one radiogroup with slide 1 checked by default', () => {
    render(<SplitSlider />);
    const inputs = radios() as HTMLInputElement[];
    expect(inputs).toHaveLength(9);
    inputs.forEach((r) => expect(r.getAttribute('name')).toBe('rfth-slide'));
    expect(inputs[0].checked).toBe(true);
    expect(inputs.slice(1).every((r) => !r.checked)).toBe(true);
  });

  it('renders 9 navigation dots labelled for each slide', () => {
    const { container } = render(<SplitSlider />);
    const labels = Array.from(container.querySelectorAll('label.rfth-dot'));
    expect(labels).toHaveLength(9);
    labels.forEach((l, i) =>
      expect(l.getAttribute('for')).toBe(`rfth-r-${i + 1}`)
    );
  });

  it('renders exactly one counter with the correct total', () => {
    const { container } = render(<SplitSlider />);
    expect(container.querySelectorAll('.rfth-counter')).toHaveLength(1);
    expect(container.querySelectorAll('.rfth-count')).toHaveLength(9);
    expect(container.querySelector('.rfth-count-total')?.textContent).toBe('09');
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

  it('leads with Sidecar (not Interceptor) on the final slide', () => {
    render(<SplitSlider />);
    expect(screen.getByText(/Sidecar Capture is the lead/i)).toBeInTheDocument();
    expect(screen.queryByText(/Interceptor is the lead/i)).not.toBeInTheDocument();
  });

  it('exposes persistent PRODUCT and BYPASS links to /product', () => {
    render(<SplitSlider />);
    const product = screen.getByRole('link', { name: 'PRODUCT' });
    const bypass = screen.getByRole('link', { name: 'BYPASS' });
    expect(product).toHaveAttribute('href', '/product');
    expect(bypass).toHaveAttribute('href', '/product');
  });

  it('keeps the CIVITAS wordmark in the footer chrome, not inside the slide stack', () => {
    const { container } = render(<SplitSlider />);
    const civ = screen.getByAltText('CIVITAS');
    expect(civ.closest('.rfth-slides')).toBeNull();
    expect(civ.closest('.rfth-chrome-bottom')).not.toBeNull();
  });

  it('renders no MENU affordance inline in the hero', () => {
    render(<SplitSlider />);
    expect(screen.queryByText('MENU')).not.toBeInTheDocument();
  });
});
