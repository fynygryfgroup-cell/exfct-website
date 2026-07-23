---
name: testing-frame-chrome
description: Test the RTFCT 4-frame chrome architecture and mobile responsive behavior. Use when verifying frame dimensions, mobile control bar, nav overlay, or identity dropdown.
---

# Testing Frame Chrome

## Environment Setup

1. Run `npm run dev` to start the local dev server (port 3000)
2. Navigate to any page (e.g. `/product`) — frames render on ALL routes

### Troubleshooting: page renders unstyled (no Tailwind)
If the page loads with default blue/underlined links and frames are NOT fixed-positioned, Tailwind likely isn't compiling. This is usually a **stale/clobbered `.next` dev cache**, not a code bug. A common cause: running `npm run build` (production) while `npm run dev` is still running overwrites the dev server's `.next`, so subsequently-loaded routes render unstyled. Verify + fix:
```bash
# served stylesheet should be tens of KB, not ~9 bytes
curl -s "http://localhost:3000/_next/static/css/app/layout.css" | wc -c
# fix: clear cache and restart (use setsid so the server survives the shell)
pkill -f "next dev"; rm -rf .next; setsid bash -c 'npm run dev > /tmp/nextdev.log 2>&1' < /dev/null & disown
```
Confirm recovery by reloading and checking a nav link's computed color is NOT `rgb(0,0,238)` (browser default). Tip: dev compiles routes lazily, so a route can flash unstyled on its very first load — pre-warm routes with `curl` (or just reload once) before recording. Never run `npm run build` against a live dev server you are testing.

## Desktop Verification (>=1024px viewport)

Use browser console to measure frame dimensions:

```js
const allFixed = document.querySelectorAll('[class*="fixed"]');
let bottomBar = null, controlBar = null;
allFixed.forEach(el => {
  if (el.className.includes('bottom-0') && el.className.includes('h-[120px]')) bottomBar = el;
  if (el.className.includes('h-[48px]') && el.className.includes('lg:hidden')) controlBar = el;
});
console.log('BOTTOM BAR HEIGHT:', bottomBar?.getBoundingClientRect().height); // expect 120
console.log('CIVITAS HEIGHT:', bottomBar?.querySelector('img')?.getBoundingClientRect().height); // expect 96
console.log('CONTROL BAR DISPLAY:', controlBar ? getComputedStyle(controlBar).display : 'N/A'); // expect none
```

Expected desktop values:
- Top frame: **96px** (static), RTFCT wordmark <=72px (note: dimensions have varied over time — 96px as of RFT-155/NVC-001; assert against `ChromeBars.tsx` `.rft-topbar`/`.rft-bottombar` rather than a hard-coded number)
- Bottom frame: **120px** (static), CIVITAS wordmark <=96px (mobile bottom collapses to 64px)
- Left nav: **280px expanded / 72px collapsed** (see Tiered Nav below), visible
- Right rail: 72px, visible (Sovereign Access Rail)
- Control bar: hidden (display: none)

### Tiered institutional nav (RFT-144)
The left nav is a grouped, collapsible control panel (not a flat link list). Structure may evolve, but as of RFT-144:
- **Four block headers** in Deep Bronze, ALL CAPS, Montserrat 300: `CORE INFRASTRUCTURE`, `VERTICAL ENFORCEMENT`, `ECOSYSTEM & INTEL`, `GOVERNANCE & ACCESS`.
- Link colors follow the Bronze Hierarchy: default Bronze Gold `#c4a35a`, hover/active Premium Gold `#e6ce7e`, non-live/coming-soon Deep Bronze `#a0906a`. No Slate text on links.
- Active route: 1px Premium-Gold **left** border bar, no background fill.
- Status indicators: 6px gold dot next to Sovereign Vault; bordered micro-badge (e.g. `PRE-ORDER`) next to non-live items like Interceptor Core.
- `Verticals` and `Legal` are **accordions** on desktop (`<button aria-expanded>`); clicking toggles the child list (Verticals → Legal/Healthcare/Finance/Government/EU Standard; Legal → Privacy/Terms/MSA/Cancellation/Safe Harbor). The accordion auto-expands the group containing the active route.
- **Collapse toggle** (top of rail): switches to a 72px icon-only rail. Collapsed links get a `title` attr (native tooltip on hover) and the toggle's `aria-label` flips between `Collapse navigation`/`Expand navigation`. State persists via `localStorage` (`rtfct-nav-collapsed`).
- Note: nav labels are the source of truth (`Platform` maps to `/product`, renamed from Product per RFT-140). Verify hrefs from the DOM rather than assuming label==path.

## Mobile Verification (<1024px viewport)

To get a mobile viewport, either use Chrome DevTools device toolbar (Ctrl+Shift+M) OR — cleaner for recordings — resize the actual Chrome window narrow so no devtools chrome appears:
```bash
wmctrl -r :ACTIVE: -b remove,maximized_vert,maximized_horz
wmctrl -r :ACTIVE: -e 0,50,30,560,1100   # ~560px wide window → <1024px viewport
```
Then hard-reload. Restore with `wmctrl -r :ACTIVE: -b add,maximized_vert,maximized_horz`.

Expected mobile values:
- Top frame: **96px** (static, same as desktop)
- Bottom frame: **64px** (mobile collapses from the 120px desktop bar), CIVITAS wordmark **48px**
- Control bar: **48px**, positioned at `bottom: 120px` (floats above the 120px footer). Content area uses `pb-[168px]` on mobile (120 footer + 48 control bar) so nothing is clipped; `lg:pb-[120px]` on desktop where the control bar is hidden.
  - Background: `#f5f0e8` (Bone White) = `rgb(245, 240, 232)`
  - Border-top: 1px solid Sovereign Slate
  - Left icon: hamburger (Menu icon, 24px)
  - Right icon: 3-dot (MoreVertical icon, 24px)
  - Icon color: `rgba(53, 86, 99, 0.6)` (Sovereign Slate at 60%)
- Left nav: hidden
- Right rail: hidden

## Typography Verification (Montserrat-only, weight ceiling, ultra-thin wordmarks)
The brand directive may lock fonts to Montserrat weights 100–400 only (no bold/medium/semibold anywhere) with ultra-thin wordmarks. To verify computed styles WITHOUT opening devtools (keeps recordings clean), drive the already-running Chrome via its CDP endpoint (`http://localhost:29229`) from a Node script — `playwright`/`puppeteer` may not be installed, but Node 20+ has a global `WebSocket`, which is enough:
```js
// node /tmp/fontcheck.mjs
const list = await (await fetch('http://localhost:29229/json')).json();
const page = list.find(t => t.type==='page' && t.url.includes('localhost:3000')) || list.find(t=>t.type==='page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
const expr = `(() => {
  const els=[...document.querySelectorAll('body *')].filter(e=>(e.textContent||'').trim().length && e.offsetParent!==null);
  const bad=els.filter(e=>parseInt(getComputedStyle(e).fontWeight)>=500);
  const fams=new Set(els.slice(0,400).map(e=>getComputedStyle(e).fontFamily));
  const wm=document.querySelector('[aria-label="RTFCT"]');
  return JSON.stringify({badCount:bad.length, families:[...fams],
    wmChildren: wm?[...wm.querySelectorAll('*')].map(e=>getComputedStyle(e).fontWeight):[]});
})()`;
ws.onopen=()=>ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:expr,returnByValue:true}}));
ws.onmessage=m=>{const d=JSON.parse(m.data); if(d.id===1){console.log(d.result?.result?.value); ws.close(); process.exit(0);}};
setTimeout(()=>{console.log('TIMEOUT');process.exit(1);},8000);
```
Expected (weights 100–400 directive): `badCount: 0`; every family string is `Montserrat...` (no Times/Hanken/Courier/serif/monospace); wordmark glyph weights all `100`/`200`. Note: `next/font` only loading weights 100–400 means even a stray `font-bold` class cannot render >400 — but still assert `badCount:0` at runtime to catch inline `fontWeight` styles. Reminder: a monospace ban breaks column alignment in terminal/`<pre>` panels — that is an expected tradeoff, flag it rather than reverting.

## Slider frame-count check
For the SplitSlider, the bottom-right counter (`NN/MM`) reveals the total frame count. To assert an exact count (e.g. 8, not a stale 9), press `ArrowDown` past the last frame and confirm the counter caps (does not wrap or advance). Slide order/labels are readable from the button `aria-label`s (`Go to slide N: THE X`) in the DOM without navigating.

## Interactive Testing

### Hamburger (left icon in control bar)
- Click opens full-screen nav overlay (z-index 44)
- Since RFT-144 the overlay mirrors the desktop **four grouped blocks** (Core Infrastructure / Vertical Enforcement / Ecosystem & Intel / Governance & Access), NOT a flat link list.
- **Mobile Verticals is a single hub link → `/verticals`** (the 5 sector sub-links are NOT expanded inline on mobile). Clicking it navigates to the Verticals hub and closes the overlay.
- Clicking any nav link closes the overlay (and navigates)
- Clicking the overlay **backdrop** (empty space outside the centered `<nav>` column) closes it; clicks inside `<nav>` do NOT close it (stopPropagation)
- Hamburger icon changes to X when overlay is open

### 3-Dot Menu (right icon in control bar)
- Click opens identity dropdown above the button
- Dropdown contains: LOGIN (href=/login)
- Dropdown background: Bone White `#f5f0e8`
- Only one menu open at a time (opening one closes the other)
- **Click-outside closes it**: a `mousedown` listener + `identityRef` closes the dropdown when clicking anywhere outside. Verify by opening ⋮ then clicking the page body — the LOGIN link should disappear from the DOM.

## Route reconciliation (single global template)
SINCE the sovereign-template consolidation there is ONE template: `GlobalFrame` wraps every route. `app/(marketing)/layout.tsx` is a pass-through (adds no chrome). There is no per-route exclusion list anymore (`lib/routes.ts` was deleted). `/resources`, `/interceptor`, and `/test-page` render inside GlobalFrame like every other interior page.
- Verify: on `/product`, click DEPLOY (`/pricing`) / COMPLIANCE / WHY RTFCT / RESOURCES — the SAME GlobalFrame chrome (top RTFCT bar, left nav with item highlighted, right Access Rail) must persist.

### Homepage `/` frame + frameless intro (RFT-155 / NVC-001)
The homepage `/` (immersive SplitSlider) is `isHome` in `GlobalFrame.tsx`: it renders the universal top/bottom rails (RTFCT + CIVITAS wordmark bars) but NOT the left/right word-strips, and reserves the rail clearance (`pt-[96px] pb-[64px] lg:pb-[120px]`, `height:100svh`) so the slider renders WITHIN the rails.
- The ONLY frameless surface is the **intro animation** (`Preloader.tsx`), which toggles the `rft-hero-intro` body class (hides both bars via opacity in `ChromeBars.tsx`) while the letters play, then removes it on exit so the rails fade in for the slider and all subsequent pages. `SplitSlider` must NOT set `rft-hero-intro` (that was the RFT-158 bug that left the whole slider frameless).
- **Capturing the frameless intro reliably:** a hard browser reload of `/` holds the previous page's paint until first paint, so it's hard to land on the Preloader letters. Instead, from an interior page (e.g. `/product`) click the top-bar RTFCT wordmark — this client-side nav remounts `Home` → `Preloader` and the letters appear instantly; screenshot ~0.3s after the click. Then wait ~2s and the rails fade back in with the slider visible.

### Top-bar logo
Wrapped in `<Link href="/">` — clicking the RTFCT wordmark navigates to `/`.

### Right-rail hover (desktop)
Access/provenance links use pure CSS `hover:text-[#e6ce7e]`. Hovered link computes `rgb(230,206,126)` (#e6ce7e gold); resting provenance links are Bone White at 60% `rgba(245,240,232,0.6)`; color self-resets on mouse-out (no stuck JS hover).

## Key Files
- `components/GlobalFrame.tsx` — main frame layout component
- Responsive breakpoint: `lg:` (1024px) via Tailwind
- Mobile classes: `lg:hidden` for control bar, `hidden lg:block` for left nav, `hidden lg:flex` for right rail

## Devin Secrets Needed
None — testing is against localhost dev server with no auth required.
