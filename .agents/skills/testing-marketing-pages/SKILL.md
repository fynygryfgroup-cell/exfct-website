---
name: testing-marketing-pages
description: Test RTFCT marketing pages end-to-end on Cloudflare Pages preview deployments. Use when verifying marketing page content, Prague Architecture tokens, pricing data, or layout changes.
---

# Testing RTFCT Marketing Pages

## Overview

RTFCT marketing pages live under `app/(marketing)/` route group with a shared layout (header 108px, footer 120px). They deploy to Cloudflare Pages and preview URLs are available on PRs.

## Environment Setup

1. **Preview URL**: Check PR comments for Cloudflare Pages bot comment — it posts both a commit-specific preview URL (`https://<hash>.rtfct-website.pages.dev`) and a branch preview URL.
2. **Dev Server**: `npm run dev` starts on port 3000 (default). Use `npm run dev -- -p 3001` for alternate port.
3. **Build**: `npm run build` — verify 0 errors and page count.
4. **Lint**: `npm run lint` — ESLint may not be fully configured (eslint@8 vs eslint-config-next@16 conflict). Build verification is sufficient.

## Key Pages to Test

### Marketing Pages (under Prague Architecture tokens)
- `/why-rtfct` — Hero, Immutable Records, Sovereign Infrastructure, Regulatory Waves
- `/compliance` — Hero, ComplianceTable, SEC/FINRA/State RIA/Municipal regulatory tables
- `/verticals` — Hero, 5 vertical cards with RECORD tier badges
- `/pricing` — 6 RECORD plans + INTERCEPTOR add-on, monthly/yearly toggle
- `/pricing?calculator=true` — RiskCalculator component (conditional on query param)
- `/resources` — Documentation, API Reference, Case Studies, Whitepapers, Newsletter signup
- `/interceptor` — INTERCEPTOR pricing ($5K/mo + $60K/yr + $800/system), Lago codes
- `/contact` — Contact form with 4 fields (name, email, org, message)
- `/vanguard` — Vanguard page with a native inline application form (POSTs to the n8n webhook) plus a preserved Nextcloud fallback link. See the `testing-vanguard-form` skill for form-specific tests.

### Prague Architecture Token Verification
- Background: `prague-obsidian` (#0f1f2a), `prague-obsidian-light` (#142838)
- Text: `prague-bone` (#f5f0e8)
- Accents: `prague-gold` (#e6ce7e)
- Structural only: `prague-slate` (#355663) — see the text hierarchy note below.

### Text Color Hierarchy (RFT-143) — slate is structural-only
As of RFT-143, Institutional Slate `#355663` (`rgb(53, 86, 99)`) must NOT be used for readable text — it is reserved for borders, dividers, indicators, hover states, structural SVG strokes/fills, and subtle backgrounds. Readable text uses a bronze/gold hierarchy:
- Primary / heading / CTA / emphasis: Premium Gold `#e6ce7e` → `rgb(230, 206, 126)` (`prague-gold`)
- Secondary / body / description / eyebrow labels: Bronze Gold `#c4a35a` → `rgb(196, 163, 90)` (`prague-bronze`)
- Tertiary / metadata / timestamps / small labels / muted terminal comments: Deep Bronze `#a0906a` → `rgb(160, 144, 106)` (`prague-bronze-deep`)

Both arbitrary Tailwind values (`text-[#355663]`) and named classes (`text-prague-slate`) were converted; when auditing a new page check for both forms. Timeline/status components (`WaveTimeline`, `EnforcementTimelinePanel`, `SplitSlider`) separate a structural `accent`/`color` field from a readable `text` field — the accent may stay slate while the readable label is bronze.

### Objective leaf-color measurement (reliable for token/color audits)
Rather than eyeballing color from a screenshot, measure computed colors in the browser console. The most reliable adversarial check is to enumerate every LEAF element (no children) with non-empty text whose computed color is the forbidden value, and assert the count is 0:
```js
[...document.querySelectorAll('*')].filter(e =>
  getComputedStyle(e).color === 'rgb(53, 86, 99)' &&   // forbidden = slate
  e.children.length === 0 && e.textContent.trim().length > 0)
```
- PASS = length `0`. If > 0, the filter also gives you the exact offending text nodes.
- The `e.children.length === 0` leaf guard matters: selecting a parent/container returns the container's own inherited color (often white/bone) and hides a broken child. Always measure the leaf that actually holds the text.
- Also spot-measure named elements (e.g. an eyebrow `<p>`) to confirm they compute to the correct bronze RGB — "not slate" alone is not proof the right token was applied.
- This technique generalizes to any color-token replacement task: set the forbidden RGB to whatever the old token was.

## Testing Checklist

### Content Verification
- Hero heading matches spec exactly
- All sections/subsections present with correct headings
- Tables have correct column headers and row data
- CTA buttons link to correct routes (usually `/pricing`)
- Tier badges on vertical cards match expected plan names

### Pricing Page
- Default billing period (yearly or monthly)
- Tiers: Community S/M/L, Forensic, Fortress, Sovereign
- Monthly prices: $2,400/$4,800/$7,200/$12,000/$18,000/$25,000
- Yearly prices: $24,000/$48,000/$72,000/$120,000/$180,000/$250,000
- Yearly monthly-equivalent: $2,000/$4,000/$6,000/$10,000/$15,000/$20,833
- Toggle switches between monthly and yearly correctly
- Monthly shows "Billed monthly. Switch to yearly and save 17%."
- Yearly shows "$X / month equivalent"

### Layout
- Fixed header (108px) with RTFCT logo + 7 nav links
- Active nav link highlighted in gold
- Fixed footer (120px) with copyright + tagline
- Content properly padded between header and footer

### GlobalSidebar
- 8 links: Product, Why RTFCT, Compliance, Verticals, Pricing, Resources, Interceptor, Vanguard
- Collapsible to ~60px icon-only rail via chevron button at top
- Expand back to 280px with full labels
- Only visible on marketing routes, never on portal routes

### Form Webhook Fallback
- Contact and newsletter forms use `process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL`
- When env var is missing: submit button gets `title="Factory relay not configured"`, button becomes disabled after first click, text "Factory relay not configured." appears below form
- When env var is set: forms POST to `${URL}/rtfct-contact`, `${URL}/rtfct-subscribe`
- Success messages: "Message transmitted" (contact), "Encrypted to the wire." (newsletter)
- **Vanguard** now has a native inline form that POSTs JSON to `${NEXT_PUBLIC_N8N_WEBHOOK_URL}/vanguard-lead` and shows the `APPLICATION RECEIVED. THE SOVEREIGN EVALUATION BEGINS.` success panel. Below it, a preserved fallback link ("Prefer the secure form? Open directly →") points to `https://cloud.rtfct.net/apps/forms/s/R8r7mc2rNiDTz3gwXPpAGodW` (Nextcloud form, `target="_blank"`). If the webhook is unreachable, the form degrades gracefully and users fall back to that link. See the `testing-vanguard-form` skill for end-to-end form tests.

### RiskCalculator (/pricing?calculator=true)
- Only renders when `?calculator=true` query param is present
- Default state: slider at 10k records, Interceptor OFF, Yearly billing selected
- Default result: Community S / community_s_yearly / $24,000/yr
- With Interceptor ON (1 system, yearly): $84,800/yr ($24K + $60K + $800)
- Savings % is dynamic (not hardcoded 17%) — changes based on Interceptor config
- Record tier mapping: 0-10k=Community S, 10k-50k=Community M, 50k-150k=Community L, 150k-300k=Forensic, 300k+=Fortress/Sovereign
- Interceptor pricing: $5K/mo base + $800/system (monthly), $60K/yr base + $800/system (yearly)

### Legal / Policy Pages (`/privacy`, `/terms`, `/cancellation`, `/safe-harbor`, `/msa`)
- These live as top-level `app/<route>/page.tsx` (NOT under `app/(marketing)/`) but still inherit the 4-frame chrome because `GlobalFrame` is mounted once at `app/layout.tsx` — so a new top-level route automatically gets top/left/right/bottom frames. Verify the chrome is present as a regression signal.
- Canonical legal copy is ported from the legacy `rtfct-vlt` repo. Section content is shared via a primitives factory (`components/legal/LegalDoc.tsx` → `createLegalPrimitives(lastUpdated)`); the same section components render each page, so a single styling regression shows on all legal pages.
- Body copy is bone (`text-prague-bone/80` → `rgba(245, 240, 232, 0.8)`), links are gold (`legalLinkClass`), table borders stay slate (`border-prague-slate/50`). These primitives had no readable slate text, so RFT-143 required no legal-page edits — but a leaf-slate-text count of 0 is still a good regression check.
- Typography canon check: read a body paragraph's computed style in the console — expect `font-family` to contain `Montserrat` and `font-weight` `400`, with NO `Times New Roman`/serif/`monospace`. This is a factual measurement and a reliable way to catch a font regression that a screenshot alone might miss.
- `/demo` is a redirect (`next.config.js` → `/contact`), not a page. On the Cloudflare preview it returns a 3xx and the browser lands on `/contact`; confirm the final URL, not just a 200.
- `/sitemap.xml` is generated by `app/sitemap.ts`. Confirm it is valid XML (`<urlset>`), includes the legal routes, and excludes redirect-only paths like `/demo`. Base host comes from `NEXT_PUBLIC_SITE_URL` (defaults to `https://rtfct.net`), so `<loc>` hosts may differ from the preview host — that is expected.

## Common Issues

- Cloudflare Pages preview URLs might not resolve with standard branch-name patterns — fall back to `npm run dev` locally for reliable testing. Local dev against the merged commit is faithful to `main`.
- The `[VANGUARD_INTAKE_URL]` placeholder in pricing CTAs is intentional — not a bug
- Portal pages (/product, /roadmap, etc.) use a different layout (GlobalFrame) — layout transition between marketing and portal is architectural/intentional
- `/product` carries its OWN hardcoded pricing (tier cards + "Full Tier Comparison" table) that is SEPARATE from `/pricing`. When pricing/taxonomy changes, both surfaces must be updated in lockstep — a `/pricing` edit alone leaves `/product` stale. Current taxonomy (keep in sync): Community S/M/L $24k/$48k/$72k, Forensic $120k, Fortress $180k, Sovereign $250k, and Interceptor Core as a usage-based add-on ($5k/mo base + $800/mo per AI system). Note the tier names evolved: the old "Dedicated" tier is now "Fortress" and "Sovereign Vault" is now "Sovereign". To verify, grep `app/product/page.tsx` for stale values like `$96,000` and confirm the tier cards / comparison table use `FORTRESS` and `SOVEREIGN` (not `DEDICATED` / `SOVEREIGN VAULT`).
- ESLint configuration conflict may cause `npm run lint` to fail — this is environmental, not code-related
- `npm run audit:style` enforces the Prague palette allowlist; if a color-token change fails it, the new hex likely needs adding to `scripts/style-audit.mjs` (that is where `#c4a35a`/`#a0906a` were allowlisted for RFT-143).
- Composer (`/composer`) is excluded from the style audit / off-limits and may legitimately retain slate icon colors — do not flag it in a slate-text audit.
- When navigating between pages with and without query params in Next.js client-side routing, the URL bar may not update immediately — use sidebar links or full page navigation to ensure clean URL state
- **Onboarding funnel (RFT-146):** the directional path is `/product` (6 tier `START ONBOARDING` → `/pricing`) → `/pricing` (6 tier `BEGIN ONBOARDING` → `/contact?plan=<code>`) → `/contact` (prefills the message textarea per tier). Plan codes: `community_s`/`community_m`/`community_l`/`forensic`/`fortress`/`sovereign`. Interceptor/EU/Vanguard CTAs on `/product` intentionally point elsewhere (`/interceptor`, `/vanguard`). To verify prefill you MUST do a fresh full page load (or open the URL directly) — the `/contact` prefill runs in a mount-time `useEffect`, so Next.js client-side nav does NOT re-run it and a stale message can persist (and plain `/contact` with no param must show an EMPTY message). Reading the `<textarea name="message">` value in the DOM is the reliable assertion.
- Anchor links to verify: `/architecture#vlt` (VLT section id) and `/interceptor` "Review Interceptor Pricing" → `/pricing#interceptor`. If an in-page anchor scrolls nowhere, grep the target page for the missing section `id`.
- `NEXT_PUBLIC_` env vars are inlined at build time — do NOT use `typeof window !== "undefined"` guards, as this causes hydration mismatches
- For interactive components like RiskCalculator, prefer `useMemo` over `useState + useEffect` to avoid flash of empty/default values on first render

## Devin Secrets Needed

None — preview deployments are publicly accessible. Form webhook testing requires `NEXT_PUBLIC_N8N_WEBHOOK_URL` env var (not available on preview by default — fallback behavior is the expected test target).
