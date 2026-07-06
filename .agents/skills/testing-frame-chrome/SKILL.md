---
name: testing-frame-chrome
description: Test the RTFCT 4-frame chrome architecture and mobile responsive behavior. Use when verifying frame dimensions, mobile control bar, nav overlay, or identity dropdown.
---

# Testing Frame Chrome

## Environment Setup

1. Run `npm run dev` to start the local dev server (port 3000)
2. Navigate to any page (e.g. `/product`) — frames render on ALL routes

### Troubleshooting: page renders unstyled (no Tailwind)
If the page loads with default blue/underlined links and frames are NOT fixed-positioned, Tailwind likely isn't compiling. This is usually a **stale `.next` dev cache**, not a code bug. Verify + fix:
```bash
# served stylesheet should be tens of KB, not ~9 bytes
curl -s "http://localhost:3000/_next/static/css/app/layout.css" | wc -c
# fix: clear cache and restart
pkill -f "next dev"; rm -rf .next; npm run dev
```
Confirm recovery by reloading and checking a nav link's computed color is NOT `rgb(0,0,238)` (browser default).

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
- Top frame: **108px** (static), RTFCT wordmark <=72px
- Bottom frame: **120px** (static), CIVITAS wordmark <=96px
- Left nav: 240px, visible
- Right rail: 72px, visible (Sovereign Access Rail)
- Control bar: hidden (display: none)

## Mobile Verification (<1024px viewport)

To get a mobile viewport, either use Chrome DevTools device toolbar (Ctrl+Shift+M) OR — cleaner for recordings — resize the actual Chrome window narrow so no devtools chrome appears:
```bash
wmctrl -r :ACTIVE: -b remove,maximized_vert,maximized_horz
wmctrl -r :ACTIVE: -e 0,50,30,560,1100   # ~560px wide window → <1024px viewport
```
Then hard-reload. Restore with `wmctrl -r :ACTIVE: -b add,maximized_vert,maximized_horz`.

Expected mobile values:
- Top frame: **108px** (static, same as desktop)
- Bottom frame: **120px** (static, same as desktop), CIVITAS wordmark **48px**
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
- Overlay contains: PRODUCT, ARCHITECTURE, DEPLOY, VERTICALS, ROADMAP, COMPLIANCE, WHY RTFCT, CONTACT, VANGUARD
- TERMS and PRIVACY links at bottom of overlay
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
SINCE the sovereign-template consolidation there is ONE template: `GlobalFrame` is the sole chrome for every route EXCEPT the homepage `/`. `app/(marketing)/layout.tsx` is a pass-through (adds no chrome) and `GlobalFrame.tsx` only bypasses `isHome`. There is no per-route exclusion list anymore (`lib/routes.ts` was deleted). `/resources`, `/interceptor`, and `/test-page` now render inside GlobalFrame like every other interior page.
- Verify: on `/product`, click DEPLOY (`/pricing`) / COMPLIANCE / WHY RTFCT / RESOURCES — the SAME GlobalFrame chrome (top RTFCT bar, left nav with item highlighted, right 72px Access Rail) must persist.
- ONLY `/` (homepage, immersive slider) renders WITHOUT GlobalFrame chrome.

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
