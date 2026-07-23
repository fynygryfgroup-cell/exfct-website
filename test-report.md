# Test Report — RFT-155 / NVC-001: Prague rails restored on the homepage slider

**PR:** https://github.com/fynygryfgroup-cell/rtfct-website/pull/79
**How tested:** Ran the site locally (`npm run dev`, `http://localhost:3000`) and exercised the homepage end-to-end through the browser. No auth required (public marketing site).

**Result:** All 3 tests passed. The live-site emergency (slider with no frame) is resolved.

---

## Tests

- **It should render the intro animation frameless (no rails)** — PASSED. During the Preloader, the "RTFCT" letters play on a black field with **no** top/bottom bars; the rails fade in as the slider appears.
- **It should render the SplitSlider WITHIN the Prague rails** — PASSED. The 96px top RTFCT rail and 120px bottom CIVITAS rail are visible on the slider, and the slide content (SIDECAR / 01 09 counter / PRODUCT+BYPASS) sits **between** the two rails.
- **It should keep the frame on interior pages (regression)** — PASSED. `/product` still shows top RTFCT bar + COMMIT, bottom CIVITAS bar, left nav strip, and right utility rail.

---

## Evidence

### 1. Intro animation is frameless (only frameless surface)
The Preloader "RTFCT" letters on black — no top/bottom rails.

![Frameless intro](/home/ubuntu/screenshots/ss_8c22e863.png)

### 2. SplitSlider rendered WITHIN the Prague rails (the fix)
Top RTFCT rail + bottom CIVITAS rail present; slide 01/09 content between them.

![Slider with rails](/home/ubuntu/screenshots/ss_d900132a.png)

### 3. Regression — interior page `/product` still fully framed
Top rail + COMMIT, bottom rail, left nav (PRODUCT highlighted), right rail (LOGIN/TERMS/PRIVACY/…).

![/product framed](/home/ubuntu/screenshots/ss_f6a0613c.png)

---

## Notes / caveats
- Tested on the **local dev build** of this PR branch (not the deployed apex). The Cloudflare Pages preview build (CI) passed; local `npm run audit:style`, `tsc --noEmit`, full Jest (102 tests), and `next build` all pass.
- The top RTFCT wordmark sits flush to the very top edge of the 96px bar (existing alignment, unchanged by this PR). Flagging as a minor cosmetic observation, not a regression.
- Scope: this is the PHASE-1 STRUCTURE fix (rails restored). The SovereignNav dual-rail drawer *content* rebuild described in RFT-155 is intentionally not part of this PR.
