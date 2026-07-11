import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import GlobalFrame from '@/components/GlobalFrame';
import { setSliderConverting } from '@/components/sliderConversion';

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
    setSliderConverting(false);
    window.localStorage.clear();
  });

  it('renders children directly on homepage (no frame)', () => {
    renderAt('/');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.queryByAltText('RTFCT')).not.toBeInTheDocument();
    expect(screen.queryByAltText('CIVITAS')).not.toBeInTheDocument();
  });

  // The slider's quiet conversion pushes /product while remaining mounted. The
  // frame must keep bypassing during that window, otherwise it re-wraps the tree
  // and remounts the slider, destroying the in-progress conversion.
  it('bypasses the frame on /product while a slider conversion is active', () => {
    setSliderConverting(true);
    renderAt('/product');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.queryByLabelText('Collapse navigation')).not.toBeInTheDocument();
    expect(screen.queryByAltText('CIVITAS')).not.toBeInTheDocument();
  });

  it('renders the full frame on a direct /product visit (no conversion)', () => {
    renderAt('/product');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByLabelText('Collapse navigation')).toBeInTheDocument();
  });

  it('renders the four institutional block headers on interior routes', () => {
    renderAt('/product');
    ['Core Infrastructure', 'Vertical Enforcement', 'Ecosystem & Intel', 'Governance & Access'].forEach((h) => {
      expect(screen.getByText(h)).toBeInTheDocument();
    });
  });

  it('renders the renamed Platform link (formerly Product) pointing at /product', () => {
    renderAt('/product');
    const platform = screen.getByText('Platform').closest('a');
    expect(platform).toHaveAttribute('href', '/product');
    expect(screen.queryByText('Product')).not.toBeInTheDocument();
  });

  it('renders Block 1/3/4 leaf links with correct hrefs', () => {
    renderAt('/architecture');
    const expected: Record<string, string> = {
      Architecture: '/architecture',
      'Sovereign Vault': '/sub-vault',
      'Interceptor Core': '/interceptor',
      Roadmap: '/roadmap',
      Vanguard: '/vanguard',
      Resources: '/resources',
      Providence: '/providence',
      Pricing: '/pricing',
      Contact: '/contact',
      Login: '/login',
      Demo: '/demo',
    };
    Object.entries(expected).forEach(([label, href]) => {
      expect(screen.getByText(label).closest('a')).toHaveAttribute('href', href);
    });
  });

  it('gives Sovereign Vault a LIVE gold dot and Interceptor Core a PRE-ORDER badge', () => {
    renderAt('/product');
    // PRE-ORDER badge text
    expect(screen.getByText('PRE-ORDER')).toBeInTheDocument();
    // Gold dot: a 6px sibling span rendered next to Sovereign Vault
    const vaultLink = screen.getByText('Sovereign Vault').closest('a')!;
    const goldDot = vaultLink.querySelector('span.rounded-full[aria-hidden="true"]');
    expect(goldDot).not.toBeNull();
  });

  it('applies Bronze Hierarchy colors: active = premium gold, inactive = bronze gold, no slate', () => {
    renderAt('/product');
    const platform = screen.getByText('Platform').closest('a')!;
    expect(platform.className).toContain('text-[#e6ce7e]');
    const architecture = screen.getByText('Architecture').closest('a')!;
    expect(architecture.className).toContain('text-[#c4a35a]');
    expect(architecture.className).not.toContain('#355663');
    expect(architecture.className).not.toContain('prague-bone');
  });

  it('marks the active page with a 1px gold left-border bar and no background fill', () => {
    renderAt('/product');
    const platformLi = screen.getByText('Platform').closest('a')!;
    const bar = platformLi.querySelector('span[aria-hidden="true"].left-0');
    expect(bar).not.toBeNull();
    expect((bar as HTMLElement).className).toContain('w-[1px]');
    expect(platformLi.className).not.toContain('bg-[');
  });

  it('renders Verticals as a collapsible accordion; children hidden until expanded', () => {
    renderAt('/product');
    const toggle = screen.getByRole('button', { name: 'Verticals' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Healthcare')).not.toBeInTheDocument();
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Healthcare').closest('a')).toHaveAttribute('href', '/verticals/healthcare');
    expect(screen.getByText('EU Standard').closest('a')).toHaveAttribute('href', '/eu-coverage');
  });

  it('auto-expands the Verticals accordion when a sub-route is active', () => {
    renderAt('/verticals/finance');
    expect(screen.getByText('Finance').closest('a')).toHaveAttribute('href', '/verticals/finance');
    expect(screen.getByRole('button', { name: 'Verticals' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('toggles the desktop rail between expanded (280px) and collapsed (72px)', () => {
    const { container } = renderAt('/product');
    const collapseBtn = screen.getByRole('button', { name: 'Collapse navigation' });
    // Expanded: 280px panel width class present somewhere
    expect(container.querySelector('.w-\\[280px\\]')).not.toBeNull();
    fireEvent.click(collapseBtn);
    // Collapsed: 72px rail; block headers hidden, expand affordance shown
    expect(screen.getByRole('button', { name: 'Expand navigation' })).toBeInTheDocument();
    expect(screen.queryByText('Core Infrastructure')).not.toBeInTheDocument();
  });

  it('wraps the top-bar logo in a link to the homepage', () => {
    renderAt('/product');
    expect(screen.getByAltText('RTFCT').closest('a')).toHaveAttribute('href', '/');
  });

  it('renders RTFCT and CIVITAS wordmarks at locked heights', () => {
    renderAt('/product');
    expect(screen.getByAltText('RTFCT').className).toContain('h-[67px]');
    expect(screen.getByAltText('CIVITAS').className).toContain('h-[86px]');
  });

  it('renders Sovereign Access Rail links', () => {
    renderAt('/product');
    expect(screen.getAllByText('LOGIN').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('DEMO').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('PRIVACY').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('TERMS').length).toBeGreaterThanOrEqual(1);
  });

  it('renders mobile control bar with hamburger and 3-dot icons', () => {
    renderAt('/product');
    expect(screen.getByLabelText('Open menu')).toBeInTheDocument();
    expect(screen.getByLabelText('Identity menu')).toBeInTheDocument();
    expect(screen.getByTestId('Menu-icon')).toBeInTheDocument();
    expect(screen.getByTestId('MoreVertical-icon')).toBeInTheDocument();
  });

  it('renders Provenance Stack legal info', () => {
    renderAt('/product');
    expect(screen.getByText('LLC CIVITAS © 2026')).toBeInTheDocument();
  });
});
