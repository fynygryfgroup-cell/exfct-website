# Test Plan — RFT-155 / NVC-001: Prague rails on the homepage slider

Target: local dev server `http://localhost:3000` (per testing-frame-chrome skill; no auth).
Change under test: the Prague **96px top rail (RTFCT wordmark)** and **120px bottom rail (CIVITAS wordmark)** must be present on the homepage SplitSlider, with the slider rendering *within* them. Only the intro animation (Preloader) is frameless.

Broken (pre-fix) behavior for contrast: the entire homepage slider had **no bars at all** (SplitSlider held `rft-hero-intro` for its whole life). So a broken build shows a bare slider with no top/bottom chrome.

## Test 1 (PRIMARY) — Rails present on the SplitSlider
1. Navigate to `http://localhost:3000/`.
2. Wait ~2.5s for the Preloader intro to finish and slide up.
3. Observe the homepage slider.

Pass criteria (all must hold):
- A **top bar** is visible at the very top spanning full width, containing the **RTFCT** wordmark (white SVG). Height ≈ 96px.
- A **bottom bar** is visible at the very bottom spanning full width, containing the **CIVITAS** wordmark (white SVG). Height ≈ 120px (desktop).
- The active slide's copy (eyebrow/headline like "SIDECAR / STRUCTURAL COMPLIANCE INFRASTRUCTURE") and the right-side counter `01 / 09` + dots are visible **between** the two bars, not hidden behind them.
- FAIL if either bar is missing (this is exactly the emergency).

## Test 2 — Intro animation is frameless
1. Hard-reload `http://localhost:3000/`.
2. Immediately capture during the Preloader (the "RTFCT" letters lighting up on black).

Pass criteria:
- During the letter animation, **no** top/bottom bars are visible (frameless intro).
- Then the bars fade in as the slider appears.
- If timing is missed, mark **inconclusive** (verified structurally by unit tests: Preloader adds/removes `rft-hero-intro`).

## Test 3 (REGRESSION) — Static page still framed
1. Navigate to `http://localhost:3000/product`.

Pass criteria:
- Top RTFCT bar + bottom CIVITAS bar present (as before), plus the left nav word-strip — confirming the frame change didn't regress interior pages.

## Evidence
- Screenshot of the slider with both rails (Test 1) — the key deliverable the ticket demands.
- Screenshot of the frameless intro if caught (Test 2).
- Screenshot of `/product` framed (Test 3).
