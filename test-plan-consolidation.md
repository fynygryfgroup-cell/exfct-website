# RFT-128 Single-Global-Template — Test Plan (PR #18, consolidation commit)

Target: local dev server `http://localhost:3000` (exact branch code). Widths: 1920x1080 (desktop) + 375x667 (mobile). Record: yes (browser UI).

## What changed (user-visible)
- All non-home pages now use ONE template (`GlobalFrame`): same top bar (RTFCT wordmark), left nav, right rail, bottom CIVITAS bar. Previously `/resources`, `/interceptor`, `/test-page` rendered a different chrome (marketing layout) — now identical.
- Header height 96px → **108px static**; footer **120px static**.
- Background unified to deep `#0f1f2a`; the lighter teal `bg-prague-obsidian-light` (#142838) section bands are gone.
- Left nav → Montserrat **200**, UPPERCASE, 0.12em, Bone White ~60% (readable, not white/invisible).
- Pricing: numbers ("$5,000"/"$60,000") + "Vanguard Cohort" heading → Montserrat **300**; cards → 1px **gold@20%** borders, transparent bg, no shadow, no colored highlighted CTA; Monthly/Yearly → 0.1em tracking.

---

## Test 1 — Single template applied to a PREVIOUSLY-EXCLUDED route (strongest signal)
Steps: Load `/resources`. Screenshot desktop.
Pass/fail (a broken/not-consolidated build looks different):
- Top bar shows the RTFCT wordmark; left nav column (PRODUCT, ARCHITECTURE, DEPLOY, VERTICALS, ROADMAP, COMPLIANCE, WHY RTFCT, CONTACT) is present; bottom bar shows CIVITAS wordmark; right rail shows LOGIN/DEMO/APPLY/CONTACT + PRIVACY/TERMS/LLC/CIVITAS.
- This is the SAME chrome as `/product`. (Pre-change, `/resources` used the `(marketing)` layout's TopFrame/GlobalSidebar — a different nav.)
- CDP assert: exactly ONE element matching `img[alt="RTFCT"]` and ONE `img[alt="CIVITAS"]` in the DOM (no duplicate frames from two layouts stacking).

## Test 2 — Header 108px / footer 120px static (computed styles, via CDP)
Steps: On `/product`, read computed `height` of the fixed top bar and bottom bar.
Pass/fail:
- Top bar computed height = **108px** (was 96px). A broken value shows 96px or other.
- Bottom bar computed height = **120px**.
- Content wrapper `padding-top` = **108px**, `padding-bottom` = **120px** (content clears the bars, no overlap).

## Test 3 — Uniform background, no lighter-teal bands
Steps: Load `/compliance` (had 3 `obsidian-light` bands) and `/vanguard`. Screenshot; sample section background colors via CDP `getComputedStyle(section).backgroundColor`.
Pass/fail:
- No section has `rgb(20, 40, 56)` (#142838). All content sections are transparent or `rgb(15, 31, 42)` (#0f1f2a).
- Visually: background is uniform deep near-black navy top-to-bottom (no alternating lighter panels).

## Test 4 — No weight ≥500 anywhere; pricing numbers + Vanguard heading = 300
Steps: On `/pricing`, run the CDP computed-style scan (from testing-frame-chrome skill).
Pass/fail:
- Count of visible text elements with computed `fontWeight >= 500` = **0**.
- All families are `Montserrat` (no Times/Hanken/Courier/serif/monospace).
- The tier price element (e.g. text containing `$` or the interceptor `$5,000`) computed `fontWeight` = **300**.
- The "Vanguard Cohort - 5 Seats Remaining" `<h2>` computed `fontWeight` = **300**.

## Test 5 — Pricing cards: gold@20% border, transparent, no shadow, no colored CTA
Steps: On `/pricing`, screenshot the tier grid + interceptor cards. CDP-read a card's `border-color`, `background-color`, `box-shadow`.
Pass/fail:
- Card `border-color` ≈ `rgba(230, 206, 126, 0.2)` (gold@20%); NOT slate `rgb(53,86,99)`.
- Card `background-color` = `rgba(0,0,0,0)` (transparent); `box-shadow` = `none`.
- No card CTA has a filled gold background (the old "Dedicated" highlighted `BEGIN ONBOARDING` was solid gold) — all CTAs are transparent with gold border/text.

## Test 6 — Left nav typography (weight 200, uppercase, tracking, readable bone)
Steps: On `/product`, CDP-read a non-active nav link (e.g. "ARCHITECTURE") computed `fontWeight`, `letterSpacing`, `textTransform`, `color`.
Pass/fail:
- `fontWeight` = **200**; `textTransform` = `uppercase`; `letterSpacing` ≈ `0.12em` (~1.3–1.4px at 11px).
- `color` is Bone White at ~60% opacity (`rgba(245, 240, 232, 0.6)`) — legible, NOT pure white and NOT near-invisible.

## Test 7 — Mobile (375x667) regression sanity
Steps: Resize to 375x667, reload `/pricing`. Screenshot.
Pass/fail:
- Single-column cards, no horizontal overflow; top bar (RTFCT) + mobile control bar (hamburger + 3-dot) visible; CIVITAS bottom bar visible.
- Typography still Montserrat thin (no serif fallback); background uniform deep navy.

---

## Wordmark integrity (covered by screenshots in Tests 1–3, 7)
- RTFCT and CIVITAS SVGs render cleanly within the 108/120 bars — not oversized, not overlapping content. (SVGs unchanged per directive; only container dims/font fixed.)

## Not in scope / flagged
- Homepage slider (`/`) keeps its RFT-128-locked 96/48 immersive chrome (flagged to user); not part of the 108/120 interior template.
- Headline casing left as-is (reference shows Title Case, directive text says sentence — flagged, awaiting decision).
