import React from 'react';
import { render, screen } from '@testing-library/react';
import GlobalFrame from '@/components/GlobalFrame';

let mockPathname = '/';
jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}));
jest.mock('next/link', () => {
  return {
    __esModule: true,
    default: ({ children, href, ...props }: React.PropsWithChildren<{ href: string }>) =>
      React.createElement('a', { href, ...props }, children),
  };
});
// Generic lucide-react mock: every icon renders a tagged <svg> regardless of name.
jest.mock('lucide-react', () => {
  const React = require('react');
  return new Proxy(
    {},
    {
      get: (_target, name) => {
        if (name === '__esModule') return true;
        const Icon = ({ size, className, style }: { size?: number; className?: string; style?: React.CSSProperties }) =>
          React.createElement('svg', { 'data-testid': `${String(name)}-icon`, width: size, className, style });
        Icon.displayName = String(name);
        return Icon;
      },
    }
  );
});

const renderAt = (path: string) => {
  mockPathname = path;
  return render(
    <GlobalFrame>
      <div data-testid="child">content</div>
    </GlobalFrame>
  );
};

describe('GlobalFrame', () => {
  afterEach(() => {
    mockPathname = '/';
    window.localStorage.clear();
  });

  it('renders children directly on homepage (no frame)', () => {
    renderAt('/');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.queryByAltText('RTFCT')).not.toBeInTheDocument();
    expect(screen.queryByAltText('CIVITAS')).not.toBeInTheDocument();
  });

  it('renders the full frame on a direct /product visit', () => {
    renderAt('/product');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByAltText('RTFCT')).toBeInTheDocument();
  });

  it('renders only the six informational left-nav items (no icons, no legal, no accordions)', () => {
    renderAt('/product');
    const expected: Record<string, string> = {
      Products: '/product',
      Pricing: '/pricing',
      Interceptor: '/interceptor',
      Vanguard: '/vanguard',
      About: '/why-rtfct',
      Contact: '/contact',
    };
    Object.entries(expected).forEach(([label, href]) => {
      expect(screen.getByText(label).closest('a')).toHaveAttribute('href', href);
    });
    // No legacy accordion / collapse controls in the left rail.
    expect(screen.queryByRole('button', { name: 'Collapse navigation' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Verticals' })).not.toBeInTheDocument();
  });

  it('marks the active informational item in premium gold, others in bronze gold', () => {
    renderAt('/product');
    const products = screen.getByText('Products').closest('a')!;
    expect(products.className).toContain('text-[#e6ce7e]');
    const pricing = screen.getByText('Pricing').closest('a')!;
    expect(pricing.className).toContain('text-[#c4a35a]');
  });

  it('wraps the top-bar logo in a link to the homepage', () => {
    renderAt('/product');
    expect(screen.getByAltText('RTFCT').closest('a')).toHaveAttribute('href', '/');
  });

  it('sizes the RTFCT and CIVITAS wordmarks responsively so they fit within the screen', () => {
    renderAt('/product');
    const rtfct = screen.getByAltText('RTFCT');
    expect(rtfct.className).toContain('object-contain');
    expect(rtfct.className).toContain('h-[clamp(');
    expect(rtfct.className).toContain('max-w-[');
    const civitas = screen.getByAltText('CIVITAS');
    expect(civitas.className).toContain('object-contain');
    expect(civitas.className).toContain('h-[clamp(');
    expect(civitas.className).toContain('max-w-[');
  });

  it('renders the Access Rail with LOGIN and legal links, and no DEMO', () => {
    renderAt('/product');
    expect(screen.getByText('LOGIN').closest('a')).toHaveAttribute('href', '/login');
    expect(screen.getByText('TERMS').closest('a')).toHaveAttribute('href', '/terms');
    expect(screen.getByText('PRIVACY').closest('a')).toHaveAttribute('href', '/privacy');
    expect(screen.getByText('MSA').closest('a')).toHaveAttribute('href', '/msa');
    expect(screen.getByText('SLA').closest('a')).toHaveAttribute('href', '/sla');
    expect(screen.getByText('CANCELLATION').closest('a')).toHaveAttribute('href', '/cancellation');
    expect(screen.queryByText('DEMO')).not.toBeInTheDocument();
  });

  it('renders a hamburger menu toggle and a mobile identity control', () => {
    renderAt('/product');
    expect(screen.getByLabelText('Open menu')).toBeInTheDocument();
    expect(screen.getByLabelText('Identity menu')).toBeInTheDocument();
    expect(screen.getByTestId('Menu-icon')).toBeInTheDocument();
    expect(screen.getByTestId('MoreVertical-icon')).toBeInTheDocument();
  });

  it('renders Provenance Stack with corrected CIVITAS LLC entity name', () => {
    renderAt('/product');
    expect(screen.getByText('CIVITAS LLC © 2026')).toBeInTheDocument();
    expect(screen.queryByText('LLC CIVITAS © 2026')).not.toBeInTheDocument();
  });
});
