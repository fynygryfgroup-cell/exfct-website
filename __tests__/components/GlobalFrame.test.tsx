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

  it('renders children directly on homepage (no frame)', () => {
    renderAt('/');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.queryByLabelText('RTFCT')).not.toBeInTheDocument();
  });

  it('renders the full frame on a direct /product visit', () => {
    renderAt('/product');
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByLabelText('RTFCT')).toBeInTheDocument();
  });

  it('renders the five left-frame nav items (no hamburger, no icons)', () => {
    renderAt('/product');
    ['Jurisdictions', 'Product', 'Roadmap', 'Resources', 'Contact'].forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
    // The hamburger is gone.
    expect(screen.queryByLabelText('Open menu')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Close menu')).not.toBeInTheDocument();
  });

  it('auto-expands the active section and toggles others on click', () => {
    renderAt('/product');
    // Product is active, so its sub-pages are visible.
    expect(screen.getByText('Sidecar Capture').closest('a')).toHaveAttribute('href', '/product');
    expect(screen.getByText('Interceptor').closest('a')).toHaveAttribute('href', '/interceptor');
    // Jurisdictions expands on click to reveal its sub-pages.
    fireEvent.click(screen.getByText('Jurisdictions'));
    expect(screen.getByText('European Union').closest('a')).toHaveAttribute('href', '/eu-coverage');
  });

  it('renders direct-link nav items without an accordion toggle', () => {
    renderAt('/product');
    const roadmap = screen.getByText('Roadmap').closest('a');
    expect(roadmap).toHaveAttribute('href', '/roadmap');
    const contact = screen.getByText('Contact').closest('a');
    expect(contact).toHaveAttribute('href', '/contact');
  });

  it('wraps the left-frame wordmark in a link to the homepage', () => {
    renderAt('/product');
    expect(screen.getByLabelText('RTFCT').closest('a')).toHaveAttribute('href', '/');
  });

  it('renders the five right-frame utility buttons and opens a drawer on click', () => {
    renderAt('/product');
    ['LOGIN', 'TERMS', 'PRIVACY', 'CANCELLATION', '©2026 CIVITAS LLC'].forEach((label) => {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    });
    expect(screen.queryByText('DEMO')).not.toBeInTheDocument();

    // Clicking TERMS opens the drawer with a link to the full page.
    fireEvent.click(screen.getByRole('button', { name: 'TERMS' }));
    expect(screen.getByText('Terms of Service')).toBeInTheDocument();
    expect(screen.getByText(/Read full Terms/).closest('a')).toHaveAttribute('href', '/terms');
  });
});
