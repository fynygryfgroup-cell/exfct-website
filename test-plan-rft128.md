# RFT-128 PR #18 — Test Plan

Target: local dev server (exact branch code) at `http://localhost:3000`. Preview URL not posted by Cloudflare bot (only a logs link); local dev is the reliable, identical target per repo skills.

Record: yes (browser UI). Desktop (maximized) + mobile (~560px window) passes.

## Scope / what changed
8-frame slider with new EU AI Act frame; Montserrat-only typography (weights 100–400, no bold, ultra-thin wordmarks, sentence-case headlines); Prague color palette enforcement; terminal ok-status contrast fix; Deploy/nav/Architecture routing fixes.

---

## Test 1 — Slider is 8 frames in the mandated order, with EU AI Act frame between Verticals and Vanguard
Steps: Load `/`. Read counter (bottom-left, `01`). Press ArrowDown 7 times, screenshotting each frame; watch counter increment `01`→`08`.
Pass/fail (concrete):
- Counter max is `08` (NOT `09` — old build had 9 slides). A 9th ArrowDown must NOT advance past `08`.
- Frame labels in order: `THE PARADIGM`, `THE COMPLIANCE STORM`, `THE ARCHITECTURE`, `THE VLT`, `THE VERTICALS`, `THE GLOBAL STANDARD`, `THE VANGUARD`, `THE INTERCEPTOR`.
- Frame 6 label = `THE GLOBAL STANDARD`, sits AFTER `THE VERTICALS` (frame 5) and BEFORE `THE VANGUARD` (frame 7).
- No frame labeled dogfooding/photo-portal exists.
Broken-looks-different: a broken reorder would show EU in wrong position or counter `09`.

## Test 2 — EU AI Act frame content + panel
Steps: On frame 6, screenshot; read headline, body, CTA, and right panel.
Pass/fail:
- Headline reads exactly: `The EU AI Act Isn't Just European. It's Everywhere.`
- Body contains `€35M` (or `35M`) and `7%` fine language and references to Annex / conformity / 1,095-day retention.
- A CTA referencing EU AI Act coverage is present (e.g. "See EU AI Act Coverage").
- Right panel `eu-globe` renders a 12-star ring in gold (#e6ce7e) over a slate globe — visible, not blank.
Broken-looks-different: missing headline/panel would be blank or default.

## Test 3 — Typography: Montserrat only, no weight >400, ultra-thin wordmarks, sentence-case headlines
Steps: On `/` frame 1, run ONE measurement in console (font verification requires computed styles):
```js
const bad = [...document.querySelectorAll('*')].filter(e=>{const w=+getComputedStyle(e).fontWeight; return w>=500 && (e.textContent||'').trim().length});
const ff = getComputedStyle(document.querySelector('h1,h2,[class*="headline"],p')).fontFamily;
console.log('WEIGHT>=500 COUNT:', bad.length, '| sample:', bad.slice(0,3).map(e=>e.tagName+':'+getComputedStyle(e).fontWeight));
console.log('FONT-FAMILY:', ff);
const wm = document.querySelector('[aria-label="RTFCT home"] span, [aria-label="RTFCT home"]');
console.log('WORDMARK WEIGHTS:', [...document.querySelectorAll('[aria-label="RTFCT home"] *')].map(e=>getComputedStyle(e).fontWeight));
```
Pass/fail:
- `WEIGHT>=500 COUNT` = `0` (no bold/medium/semibold anywhere rendered).
- `FONT-FAMILY` string contains `Montserrat` and does NOT contain `Times`, `Hanken`, `Courier`, serif, or monospace.
- Wordmark (RTFCT top bar) computed weights are all `100` or `200` (ultra-thin).
- Visual: headline `The Era of Aspirational Governance Is Over.` renders in sentence case (NOT ALL-CAPS, NOT Title Case), thin weight.
Broken-looks-different: a missed migration would show a weight ≥500 element or a serif/mono family; a broken wordmark would be weight ≥300.

## Test 4 — Terminal panel ok-status contrast fix (frame 3, ARCHITECTURE)
Steps: Navigate to frame 3 (`THE ARCHITECTURE`, terminal panel). Screenshot the terminal.
Pass/fail:
- The `✓` success lines (e.g. "14,847 interactions logged today", "Policy loaded") render in Bone White (`#f5f0e8`) — clearly legible against the obsidian `#0f1f2a` panel.
- They are NOT dark green (`#2d5a27`) / near-invisible.
Broken-looks-different: pre-fix, these lines were near-invisible dark-on-dark.

## Test 5 — Key CTA routing (interior pages)
Steps:
- Go to `/architecture`; click `Begin Onboarding`. Assert URL becomes `/vanguard`.
- Go to `/pricing`; inspect the primary CTA(s). Assert no `mailto:` links; primary CTA routes to `/vanguard`. Assert fine print reads `36-month commitment` (NOT 12-month) and an `Interceptor Core` `PRE-ORDER` badge is present.
Broken-looks-different: old build routed to `/product` and used `mailto:`/12-month.

## Test 6 — Mobile responsive (regression sanity)
Steps: Resize window to ~560px wide, hard-reload `/`. Screenshot slider frame 1.
Pass/fail:
- Slider renders single-column, readable; counter + nav dots present; no horizontal overflow.
- Typography still Montserrat thin (no fallback serif).

---

## Not in scope / flagged
- Terminal + Composer `<pre>` monospace alignment: intentionally NOT reverted (banned by directive) — flagged to user; will note visually.
- WaveTimeline `INCOMING` vs `UPCOMING` unit test: pre-existing failure on main, unrelated.
- Phase 2B/2C/2D page rebuilds + Phase 3 recovery: not in this PR.
