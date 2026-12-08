/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Package 04/05/12.B.1 — product suite route retirement
      { source: '/product/roadmap-2-boundary', destination: '/product#evolution', permanent: true },
      { source: '/product/white-label', destination: '/plans#partners', permanent: true },
      { source: '/product/interceptor', destination: '/product/clearance', permanent: true },
      { source: '/product/rtfct', destination: '/product/exfct', permanent: true },
      // End Package 04/05/12.B.1
      { source: '/interceptor', destination: '/clearance', permanent: true },
      { source: '/why-rtfct', destination: '/why-exfct', permanent: true },
      { source: '/resources/blog/rtfct-saves-you-10x-4000x-its-cost', destination: '/resources/blog/exfct-saves-you-10x-4000x-its-cost', permanent: true },
      { source: '/resources/blog/real-time-policy-enforcement-rtfcts-interceptor-works', destination: '/resources/blog/real-time-policy-enforcement-exfcts-interceptor-works', permanent: true },
      { source: '/resources/blog/most-ai-compliance-tools-fail-rtfct-fixes', destination: '/resources/blog/most-ai-compliance-tools-fail-exfct-fixes', permanent: true },
      {
        source: '/product/roadmap-3-civitas-heart',
        destination: '/product',
        permanent: true,
      },
      {
        source: '/compliance',
        destination: '/coverage',
        permanent: true,
      },
      // Package 4 — Items 06/12.A/14/15 redirects
      { source: '/vanguard', destination: '/plans', permanent: true },
      { source: '/legal/cancellation', destination: '/legal/msa', permanent: true },
      { source: '/cancellation', destination: '/legal/msa', permanent: true },
      { source: '/legal/licensing', destination: '/legal/msa', permanent: true },
      { source: '/governance/cryptographic-warranty', destination: '/trust/security', permanent: true },
      { source: '/safe-harbor', destination: '/trust/security', permanent: true },
      { source: '/governance/how-we-govern-our-ai', destination: '/product', permanent: true },
      { source: '/governance/our-ai', destination: '/product', permanent: true },
      { source: '/legal/service-levels', destination: '/legal/sla', permanent: true },
      { source: '/sla', destination: '/legal/sla', permanent: true },
      { source: '/governance/subprocessors', destination: '/trust/subprocessors', permanent: true },
      { source: '/terms', destination: '/legal/terms', permanent: true },
      { source: '/privacy', destination: '/legal/privacy', permanent: true },
      { source: '/msa', destination: '/legal/msa', permanent: true },
      { source: '/wla', destination: '/legal/partner-agreement', permanent: true },
      { source: '/legal/acceptable-use', destination: '/legal/aup', permanent: true },
      { source: '/legal', destination: '/legal/terms', permanent: true },
      { source: '/white-label', destination: '/plans#partners', permanent: true },
      // End Package 4
      { source: '/founder-pass', destination: '/founders-pass', permanent: true },
      {
        source: '/pricing',
        destination: '/plans',
        permanent: true,
      },
      {
        source: '/checkout',
        destination: '/plans',
        permanent: true,
      },
      {
        source: '/demo',
        destination: '/contact',
        permanent: false,
      },
      {
        source: '/licensing',
        destination: '/partners',
        permanent: true,
      },
      {
        source: '/checkout/msa',
        destination: '/plans',
        permanent: false,
      },
      {
        source: '/how-to/sample-:doc(msa|sla|wla)',
        destination: '/plans',
        permanent: false,
      },
      // Direct .pdf links resolve to the HTML page, which carries the download CTA.
      {
        source: '/resources/whitepapers/:slug.pdf',
        destination: '/resources/whitepapers/:slug',
        permanent: true,
      },
      {
        source: '/resources/webinars/:slug.pdf',
        destination: '/resources/webinars/:slug',
        permanent: true,
      },
      {
        source: '/resources/blog/:slug.pdf',
        destination: '/resources/blog/:slug',
        permanent: true,
      },
      {
        source: '/resources/case-studies',
        destination: '/resources/industry',
        permanent: true,
      },
      {
        source: '/resources/industry/:slug.pdf',
        destination: '/resources/industry/:slug',
        permanent: true,
      },
    ]
  },
  async headers() {
    if (process.env.NODE_ENV !== 'production') return []
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https:",
              "connect-src 'self' https://helix.fynygryfgroup.com",
              "frame-src 'self' https://player.vimeo.com https://www.youtube-nocookie.com",
              "frame-ancestors 'none'",
            ].join('; '),
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig