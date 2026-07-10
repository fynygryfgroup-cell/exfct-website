---
name: testing-rtfct-website
description: Test the rtfct-website end-to-end on Cloudflare Pages preview deployments. Use when verifying UI rendering, security headers, or CSP compliance after changes.
---

# Testing rtfct-website

## Environment

- **Hosting:** Cloudflare Pages (static export from Next.js)
- **Preview URLs:** Found in the PR comments from `cloudflare-workers-and-pages[bot]`. Format: `https://<hash>.rtfct-website.pages.dev`
- **CI:** Cloudflare Pages build + Devin Review
- **Framework:** Next.js (App Router, all `"use client"` components)
- **No secrets required** for testing — this is a public marketing site

## How to Get the Preview URL

1. Check PR comments for the Cloudflare Pages bot comment
2. Use the "Preview URL" (not the "Branch Preview URL") for testing
3. The preview URL is available after CI passes

## Testing Security Headers

Verify headers via curl — this is the most reliable method since browser DevTools may not show all response headers:

```bash
curl -sI https://<preview-url>/ | grep -iE '(x-frame-options|x-content-type|strict-transport|referrer-policy|permissions-policy|content-security-policy|x-powered-by)'
```

Expected headers (configured in `next.config.js`):
- `x-frame-options: DENY`
- `x-content-type-options: nosniff`
- `strict-transport-security: max-age=63072000; includeSubDomains; preload`
- `referrer-policy: strict-origin-when-cross-origin`
- `permissions-policy: camera=(), microphone=(), geolocation=()`
- `content-security-policy: default-src 'self'; script-src 'self' 'unsafe-inline'; ...`
- `x-powered-by` should be **absent**

Test on multiple routes (e.g., `/` and `/product`) to confirm the `source: '/(.*)'` pattern works.

## Testing CSP Compliance

CSP can break the site if too restrictive. Check:

1. **Browser console** — Open DevTools Console on homepage and interior pages. Look for:
   - "Refused to load" or "Refused to execute" errors (CSP blocks)
   - "Content Security Policy" violation warnings
2. **Google Fonts** — The site uses Montserrat from Google Fonts. If CSP blocks it, text will render in serif fallback. CSP must allow `fonts.googleapis.com` (styles) and `fonts.gstatic.com` (font files).
3. **Inline scripts** — Next.js requires `'unsafe-inline'` for hydration. Without it, the page will render server-side HTML but won't be interactive.

## Testing Site Rendering

### Homepage (`/`)
- Full-screen split slider with 9 slides
- Dark background (#090909)
- Navigation dots on right side
- Slide counter (e.g., "01/09") in bottom-left
- Enforcement timeline panel on right side of slide 1
- Arrow keys (Up/Down) navigate between slides
- SVG lattice panel on VLT slide (slide 3)

### Interior Pages (`/product`, `/architecture`, `/roadmap`, etc.)
- GlobalFrame layout: RTFCT logo top bar + left sidebar navigation
- Active page highlighted with gold indicator in sidebar
- Sidebar links: PRODUCT, ARCHITECTURE, DEPLOY, VERTICALS, ROADMAP, COVERAGE, WHY RTFCT, CONTACT
  - Note: `/compliance` was renamed to `/coverage` (308 permanent redirect in `next.config.js`). `/compliance` should still resolve by redirecting; verify with `curl -sI .../compliance | grep -i '^HTTP\|^location'`.
- "APPLY FOR VANGUARD" link at bottom of sidebar

## Production domain vs Pages deployment (verify deployment finalization)

The apex domain (`rtfct.net`) and the Pages project alias (`rtfct-website.pages.dev`) can diverge — the apex may be bound to a stale/older origin. When a task asks to verify the live site reflects the latest `main` deployment, check BOTH and compare route-by-route:

```bash
for r in / /pricing /vanguard /coverage /interceptor /product; do
  printf "%-12s apex=" "$r"; curl -sI "https://rtfct.net$r" | grep -i '^HTTP' | tr -d '\r'
  printf "             pages="; curl -sI "https://rtfct-website.pages.dev$r" | grep -i '^HTTP' | tr -d '\r'
done
```

Symptom seen before: `rtfct.net` returned 200 only for `/` and **404 for every deep route**, while `rtfct-website.pages.dev` served them all 200. Diagnostic tell: the current Pages deployment emits `x-nextjs-prerender: 1` on prerendered routes; if the apex responses lack that header, the apex is pointing at a different origin. This is a Cloudflare custom-domain/binding issue (fix in the Cloudflare dashboard: re-point the custom domain to the current Pages project's production deployment, or remove a stale Worker/route), NOT a code bug in the PR. Flag it to the user rather than editing code.

## Known Issues

- `[VANGUARD_INTAKE_URL]` and `[APPOINTMENTS_URL]` are placeholder hrefs that will 404 — these are intentional placeholders, not bugs
- Cloudflare Pages adds its own `access-control-allow-origin: *` header — this is from Cloudflare, not the app config
- `npm audit` may show vulnerabilities in `js-yaml` (dev-only, via jest) and `postcss` (bundled in Next.js) — these are unfixable without upstream changes

## Build & Test Commands

```bash
npm install
npm run build    # Next.js production build
npm test         # Jest test suite (97 tests)
npm run dev      # Local dev server (port 3000)
```

## Devin Secrets Needed

None — this is a public marketing site with no authentication or API keys required for testing.
