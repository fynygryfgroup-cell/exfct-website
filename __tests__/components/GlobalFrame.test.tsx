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
jest.mock('lucide-react', () => ({
  Menu: ({ size, className, style }: { size: number; className?: string; style?: React.CSSProperties }) =>
    React.createElement('svg', { 'data-testid': 'menu-icon', width: size, className, style }),
  X: ({ size, className, style }: { size: number; className?: string; style?: React.CSSProperties }) =>
    React.createElement('svg', { 'data-testid': 'x-icon', width: size, className, style }),
  MoreVertical: ({ size, className, style }: { size: number; className?: string; style?: React.CSSProperties }) =>
    React.createElement('svg', { 'data-testid': 'more-vertical-icon', width: size, className, style }),
}));

describe('GlobalFrame', () => {
  afterEach(() => {
    mockPathname = '/';
  });

  it('renders children directly on homepage (no frame)', () => {
    mockPathname = '/';
    render(
      <GlobalFrame>
        <div data-testid="child">Home Content</div>
      </GlobalFrame>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.queryByAltText('RTFCT')).not.toBeInTheDocument();
    expect(screen.queryByAltText('CIVITAS')).not.toBeInTheDocument();
  });

  it('renders navigation frame on non-homepage routes', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div data-testid="child">Page Content</div>
      </GlobalFrame>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByText('PRODUCT')).toBeInTheDocument();
  });

  it('renders GlobalFrame chrome on left-nav marketing routes', () => {
    mockPathname = '/pricing';
    render(
      <GlobalFrame>
        <div data-testid="child">Pricing Content</div>
      </GlobalFrame>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByAltText('RTFCT')).toBeInTheDocument();
    expect(screen.getByText('PRODUCT')).toBeInTheDocument();
  });

  it('renders the single global frame on all interior routes, including formerly-excluded ones', () => {
    mockPathname = '/resources';
    render(
      <GlobalFrame>
        <div data-testid="child">Resources Content</div>
      </GlobalFrame>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
    // Consolidation: /resources, /interceptor, /test-page now inherit GlobalFrame.
    expect(screen.getByAltText('RTFCT')).toBeInTheDocument();
    expect(screen.getByText('PRODUCT')).toBeInTheDocument();
  });

  it('wraps the top-bar logo in a link to the homepage', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const logo = screen.getByAltText('RTFCT');
    const link = logo.closest('a');
    expect(link).toHaveAttribute('href', '/');
  });

  it('renders all primary nav links', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const navLinks = ['PRODUCT', 'ARCHITECTURE', 'DEPLOY', 'VERTICALS', 'ROADMAP'];
    navLinks.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it('renders all secondary nav links', () => {
    mockPathname = '/architecture';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const secondaryLinks = ['COVERAGE', 'WHY RTFCT', 'CONTACT'];
    secondaryLinks.forEach((label) => {
      const matches = screen.getAllByText(label);
      expect(matches.length).toBeGreaterThanOrEqual(1);
    });
  });

  it('renders the Vanguard link', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    expect(screen.getByText('APPLY FOR VANGUARD')).toBeInTheDocument();
  });

  it('renders RTFCT wordmark in top bar and CIVITAS wordmark in bottom bar', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const rtfctLogo = screen.getByAltText('RTFCT');
    expect(rtfctLogo).toBeInTheDocument();
    const civitasLogo = screen.getByAltText('CIVITAS');
    expect(civitasLogo).toBeInTheDocument();
    expect(rtfctLogo.className).toContain('h-[67px]');
    expect(civitasLogo.className).toContain('h-[86px]');
  });

  it('renders Sovereign Access Rail links', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    expect(screen.getAllByText('LOGIN').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('DEMO')).toBeInTheDocument();
    expect(screen.getAllByText('PRIVACY').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('TERMS').length).toBeGreaterThanOrEqual(1);
  });

  it('renders mobile control bar with hamburger and 3-dot icons', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    expect(screen.getByLabelText('Open menu')).toBeInTheDocument();
    expect(screen.getByLabelText('Identity menu')).toBeInTheDocument();
    expect(screen.getByTestId('menu-icon')).toBeInTheDocument();
    expect(screen.getByTestId('more-vertical-icon')).toBeInTheDocument();
  });

  it('renders Provenance Stack legal info', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    expect(screen.getByText('LLC')).toBeInTheDocument();
    expect(screen.getByText('CIVITAS')).toBeInTheDocument();
    expect(screen.getByText('© 2026')).toBeInTheDocument();
  });

  it('highlights the active nav link', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const productLink = screen.getByText('PRODUCT');
    expect(productLink.className).toContain('text-[#e6ce7e]');
    // 2E: active state must NOT push text (no left border / padding shift).
    expect(productLink.className).not.toContain('border-l-2');
    // Active state uses a right-edge 2px gold bar sibling instead.
    const goldBar = productLink.parentElement?.querySelector('span[aria-hidden="true"]');
    expect(goldBar).not.toBeNull();
    expect((goldBar as HTMLElement).className).toContain('bg-[#e6ce7e]');
  });

  it('does not highlight inactive nav links', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const architectureLink = screen.getByText('ARCHITECTURE');
    expect(architectureLink.className).toContain('text-prague-bone/60');
    expect(architectureLink.className).not.toContain('border-l-2');
  });

  it('navigates correctly with proper hrefs', () => {
    mockPathname = '/architecture';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const productLink = screen.getByText('PRODUCT').closest('a');
    expect(productLink).toHaveAttribute('href', '/product');
    const coverageLink = screen.getByText('COVERAGE').closest('a');
    expect(coverageLink).toHaveAttribute('href', '/coverage');
  });
});
