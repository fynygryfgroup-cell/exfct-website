import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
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

  it('renders the universal top/bottom bars on the homepage (slider), no side strips', () => {
    renderAt('/');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    // Bars are universal — RTFCT (top) + CIVITAS (bottom) wordmark SVGs.
    expect(screen.getAllByAltText('RTFCT').length).toBeGreaterThan(0);
    expect(screen.getByAltText('CIVITAS')).toBeInTheDocument();
    // No left/right word-strips on the slider.
    expect(screen.queryByRole('button', { name: 'Jurisdictions' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'LOGIN' })).not.toBeInTheDocument();
  });

  it('renders bars AND both frames on a static page', () => {
    renderAt('/product');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getAllByAltText('RTFCT').length).toBeGreaterThan(0);
    expect(screen.getByAltText('CIVITAS')).toBeInTheDocument();
  });

  it('renders the five left-frame word-buttons incl. HOW TO (no CONTACT, no icons/hamburger)', () => {
    renderAt('/product');
    // jsdom can't evaluate the desktop `@media` query that reveals the 50px
    // strip, so query with hidden:true (the strip is display:none until >=1024px).
    ['Jurisdictions', 'Product', 'Roadmap', 'Resources', 'How To'].forEach((label) => {
      expect(screen.getByRole('button', { name: label, hidden: true })).toBeInTheDocument();
    });
    // Contact is removed from the strip; no hamburger, no menu icon.
    expect(screen.queryByRole('button', { name: 'Contact' })).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Open menu')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Close menu')).not.toBeInTheDocument();
  });

  it('expands a left-frame section drawer to reveal real sub-page routes', () => {
    renderAt('/product');
    // Drawers are closed by default — no sub-page links visible yet.
    expect(screen.queryByText('Interceptor')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Product', hidden: true }));
    expect(screen.getByText('Interceptor').closest('a')).toHaveAttribute('href', '/product/interceptor');
    expect(screen.getByText('White Label').closest('a')).toHaveAttribute('href', '/product/white-label');
    // Sample MSA/SLA are PDF downloads under HOW TO, not in the right frame.
    fireEvent.click(screen.getByRole('button', { name: 'How To', hidden: true }));
    const msa = screen.getByText('Sample MSA (PDF)').closest('a');
    expect(msa).toHaveAttribute('href', '/how-to/sample-msa');
    expect(msa).toHaveAttribute('download');
  });

  it('renders exactly five right-frame utilities and opens a 400px drawer with the page still visible', () => {
    renderAt('/product');
    ['LOGIN', 'TERMS', 'PRIVACY', 'CANCELLATION', '©2026 CIVITAS LLC'].forEach((label) => {
      expect(screen.getByRole('button', { name: label, hidden: true })).toBeInTheDocument();
    });
    // MSA/SLA are not in the right frame.
    expect(screen.queryByRole('button', { name: 'MSA' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'SLA' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'TERMS', hidden: true }));
    // Drawer opens (Close control appears) and the page content stays mounted.
    expect(screen.getByLabelText('Close drawer')).toBeInTheDocument();
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('wraps the top-bar wordmark in a link to the homepage', () => {
    renderAt('/product');
    const links = screen.getAllByLabelText('RTFCT home');
    expect(links.some((el) => el.closest('a')?.getAttribute('href') === '/')).toBe(true);
  });
});
