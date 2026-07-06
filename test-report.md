# RFT-128 PR #18 — Test Report

**How tested:** Ran the exact branch code on the local dev server (`http://localhost:3000`) and exercised the 8-frame slider + interior pages end-to-end at desktop (maximized) and mobile (~560px) widths. Font weights verified against live computed styles via Chrome DevTools Protocol. CI on PR #18 is green (Cloudflare Pages + Devin Review).

**Result: all 6 tests passed.** No deviations from the locked RFT-128 spec found in the tested scope. Items intentionally out of scope / previously flagged are listed at the bottom.

---

## Test 1 — Slider is 8 frames in mandated order, EU AI Act between Verticals and Vanguard — PASSED
- Counter reads `01/08` on load and caps at `08/08` — a 9th ArrowDown does NOT advance past 08 (old build had 9 slides).
- Slide aria-labels in order: `THE PARADIGM`, `THE COMPLIANCE STORM`, `THE ARCHITECTURE`, `THE VLT`, `THE VERTICALS`, `THE GLOBAL STANDARD`, `THE VANGUARD`, `THE INTERCEPTOR`.
- Frame 6 = `THE GLOBAL STANDARD` (EU), sitting AFTER `THE VERTICALS` (5) and BEFORE `THE VANGUARD` (7). No dogfooding/photo-portal frame exists.

| Frame 1 — THE PARADIGM (01/08) | Frame 8 — THE INTERCEPTOR (08/08) |
| --- | --- |
| ![frame1](/home/ubuntu/screenshots/ss_30fbe12c.png) | ![frame8](/home/ubuntu/screenshots/ss_559f916f.png) |

Counter caps at 08/08 (no 9th slide):

![counter](/home/ubuntu/screenshots/ss_zoom_2493cede.png)

## Test 2 — EU AI Act frame content + panel — PASSED
- Headline exactly: `The EU AI Act Isn't Just European. It's Everywhere.`
- Body contains `€35M`, `7%`, `Annex I-III`, `conformity assessments`, `GDPR`, and `1,095-day retention` + `Sovereign Vault + Interceptor EU`.
- CTA `See EU AI Act Coverage` → `/eu-coverage`.
- Right panel renders a gold (#e6ce7e) 12-star ring over a slate globe; `Fines: €35M or 7% Revenue` label present.

![eu-frame](/home/ubuntu/screenshots/ss_d1809f7e.png)

## Test 3 — Typography: Montserrat only, no weight >400, ultra-thin wordmarks — PASSED
Verified against live computed styles (CDP):
- Elements with `font-weight >= 500`: **0**.
- Font families in use: only `Montserrat` (+ Montserrat Fallback / sans-serif). No Times / Hanken / Courier / serif / monospace.
- RTFCT wordmark glyph weights: `[100, 100, 200, 200, 200]` (ultra-thin). CIVITAS wordmark: `200`.
- Headlines render sentence-case and thin (e.g. "The Era of Aspirational Governance Is Over.").

```
{ "badCount": 0, "families": ["Montserrat, \"Montserrat Fallback\"", "Montserrat, sans-serif"],
  "wmChildren": ["100","100","200","200","200"], "civWeight": "200" }
```

## Test 4 — Terminal ok-status contrast fix (frame 3) — PASSED
- The `✓` success lines ("Policy loaded", "Interceptor bound", "VLT anchor", "14,847 interactions logged today") render in Bone White (#f5f0e8), clearly legible on the obsidian panel — NOT the old near-invisible dark green.

![terminal](/home/ubuntu/screenshots/ss_zoom_44558b9a.png)

## Test 5 — Interior-page CTA routing + Deploy terms — PASSED
- `/architecture` → clicking `Begin Onboarding` navigates to `/vanguard` (confirmed by URL + landing page "Seven Seats. Direct Influence.").
- `/pricing`: no `mailto:` links — all tier CTAs and Vanguard CTA route to `/vanguard`.
- Fine print reads `Minimum 36-month commitment` (not 12-month).
- `Interceptor Core - Pre-Order · US + EU (one platform)` badge present. Monthly/Yearly toggle present.

| Architecture "Begin Onboarding" | Deploy/pricing (36-month + Pre-Order badge) |
| --- | --- |
| ![arch](/home/ubuntu/screenshots/ss_891912f9.png) | ![pricing](/home/ubuntu/screenshots/ss_f47b7f41.png) |

## Test 6 — Mobile responsive (~560px) — PASSED
- Slider renders single-column, readable; counter `01/08` + nav dots + BYPASS present; no horizontal overflow.
- Typography still Montserrat thin (no fallback serif).

![mobile](/home/ubuntu/screenshots/ss_8c14118b.png)

---

## Not in scope / previously flagged (unchanged, awaiting your decision)
- **Terminal + Composer `<pre>` monospace alignment**: intentionally NOT reverted (directive banned monospace). Columns like `gpt-4o → ALLOWED` no longer align. Flagged for a possible scoped monospace exception on code/terminal content only.
- **Vanguard term inconsistency**: `/pricing` says "36-month" (per RFT-128) but `/vanguard` still says "minimum 12 months". RFT-128 only specified the Deploy page — flagged for whether to unify.
- **Urgency color flattening**: Phase 4 palette-lock removed distinct urgency colors (orange/amber) → all Sovereign Gold. Flagged as a brand decision.
- **Phase 2B/2C/2D page rebuilds + Phase 3 recovery** (`/resources`, standalone `/interceptor`, `/test-page`): not part of PR #18.
- **WaveTimeline unit test** (`INCOMING` vs `UPCOMING`): pre-existing failure on main, unrelated to this PR.
