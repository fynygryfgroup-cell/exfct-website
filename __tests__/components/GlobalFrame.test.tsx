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

describe('GlobalFrame', () => {
  afterEach(() => {
    mockPathname = '/';
  });

  it('renders children directly on homepage (no frame)', () => {
    mockPathname = '/';
    const { container } = render(
      <GlobalFrame>
        <div data-testid="child">Home Content</div>
      </GlobalFrame>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
    // No nav should be rendered on homepage
    expect(screen.queryByText('PRODUCT')).not.toBeInTheDocument();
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
    mockPathname = '/compliance';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const secondaryLinks = ['COMPLIANCE', 'WHY RTFCT', 'CONTACT'];
    secondaryLinks.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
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
    expect(productLink.className).toContain('border-l-2');
  });

  it('does not highlight inactive nav links', () => {
    mockPathname = '/product';
    render(
      <GlobalFrame>
        <div>content</div>
      </GlobalFrame>
    );
    const architectureLink = screen.getByText('ARCHITECTURE');
    expect(architectureLink.className).toContain('text-opacity-45');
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
    const complianceLink = screen.getByText('COMPLIANCE').closest('a');
    expect(complianceLink).toHaveAttribute('href', '/compliance');
  });
});
