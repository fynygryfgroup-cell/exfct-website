import React from 'react';
import { render, screen } from '@testing-library/react';
import LatticePanel from '@/components/LatticePanel';

describe('LatticePanel', () => {
  it('renders an SVG element', () => {
    const { container } = render(<LatticePanel />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders the correct viewBox', () => {
    const { container } = render(<LatticePanel />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 880 640');
  });

  it('renders 19 node circles (inner dots)', () => {
    const { container } = render(<LatticePanel />);
    const circles = container.querySelectorAll('circle[r="3"]');
    expect(circles).toHaveLength(19);
  });

  it('renders 19 node outer rings', () => {
    const { container } = render(<LatticePanel />);
    const rings = container.querySelectorAll('circle[r="10"]');
    expect(rings).toHaveLength(19);
  });

  it('renders grid lines', () => {
    const { container } = render(<LatticePanel />);
    // Horizontal grid: 13 lines, Vertical grid: 17 lines
    const horizontalLines = container.querySelectorAll('line[y1="0"]');
    const verticalLines = container.querySelectorAll('line[x1="0"]');
    // Vertical grid lines have x1=i*54, y1=0
    expect(horizontalLines.length).toBeGreaterThan(0);
  });

  it('renders edge connections between nodes', () => {
    const { container } = render(<LatticePanel />);
    // 27 edges + grid lines; edges have strokeOpacity="0.2"
    const edges = container.querySelectorAll('line[stroke-opacity="0.2"]');
    expect(edges).toHaveLength(27);
  });

  it('renders the highlight polyline path', () => {
    const { container } = render(<LatticePanel />);
    const polyline = container.querySelector('polyline');
    expect(polyline).toBeInTheDocument();
    expect(polyline).toHaveAttribute('points', '120,140 370,190 460,295 415,445 415,575');
  });

  it('renders SHA3-256 annotation text', () => {
    render(<LatticePanel />);
    expect(screen.getByText('SHA3-256: a8f2c1d4...')).toBeInTheDocument();
  });

  it('renders VERIFIED count text', () => {
    render(<LatticePanel />);
    expect(screen.getByText('VERIFIED: 14,847')).toBeInTheDocument();
  });

  it('renders ANCHOR text', () => {
    render(<LatticePanel />);
    expect(screen.getByText('ANCHOR: 1095d')).toBeInTheDocument();
  });

  it('renders glow filter definition', () => {
    const { container } = render(<LatticePanel />);
    const filter = container.querySelector('filter#glow');
    expect(filter).toBeInTheDocument();
  });
});
