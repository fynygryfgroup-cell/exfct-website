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
  if (el.className.includes('bottom-0') && el.className.includes('h-[72px]')) bottomBar = el;
  if (el.className.includes('h-[48px]') && el.className.includes('lg:hidden')) controlBar = el;
});
console.log('BOTTOM BAR HEIGHT:', bottomBar?.getBoundingClientRect().height); // expect 120
console.log('CIVITAS HEIGHT:', bottomBar?.querySelector('img')?.getBoundingClientRect().height); // expect 96
console.log('CONTROL BAR DISPLAY:', controlBar ? getComputedStyle(controlBar).display : 'N/A'); // expect none
```

Expected desktop values:
- Top frame: 96px, RTFCT wordmark <=72px
- Bottom frame: 120px, CIVITAS wordmark <=96px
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
- Top frame: 96px (unchanged, brand signature)
- Bottom frame: **72px**, CIVITAS wordmark **48px**
- Control bar: **48px**, positioned at `bottom: 72px`
  - Background: `#f5f0e8` (Bone White) = `rgb(245, 240, 232)`
  - Border-top: 1px solid Sovereign Slate
  - Left icon: hamburger (Menu icon, 24px)
  - Right icon: 3-dot (MoreVertical icon, 24px)
  - Icon color: `rgba(53, 86, 99, 0.6)` (Sovereign Slate at 60%)
- Left nav: hidden
- Right rail: hidden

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

## Route reconciliation (sovereign frame)
Left-nav routes render INSIDE GlobalFrame — do NOT expect a layout swap when navigating between them. Source of truth: `lib/routes.ts` `GLOBAL_FRAME_EXCLUDED_ROUTES` (only `/resources`, `/interceptor`, `/test-page` are excluded). Both `GlobalFrame.tsx` and `app/(marketing)/layout.tsx` import `isGlobalFrameExcluded` so no route gets double chrome.
- Verify: on `/product`, click DEPLOY (`/pricing`) / COMPLIANCE / WHY RTFCT — the SAME GlobalFrame chrome (top RTFCT bar, left nav with item highlighted, right 72px Access Rail) must persist.
- `/` (homepage) and the 3 excluded routes render WITHOUT GlobalFrame chrome.

### Top-bar logo
Wrapped in `<Link href="/">` — clicking the RTFCT wordmark navigates to `/`.

### Right-rail hover (desktop)
Access/provenance links use pure CSS `text-[#355663]/60 hover:text-[#e6ce7e]`. Hovered link computes `rgb(230,206,126)` (#e6ce7e gold); resting links `rgba(53,86,99,0.6)`; color self-resets on mouse-out (no stuck JS hover).

## Key Files
- `components/GlobalFrame.tsx` — main frame layout component
- Responsive breakpoint: `lg:` (1024px) via Tailwind
- Mobile classes: `lg:hidden` for control bar, `hidden lg:block` for left nav, `hidden lg:flex` for right rail

## Devin Secrets Needed
None — testing is against localhost dev server with no auth required.
