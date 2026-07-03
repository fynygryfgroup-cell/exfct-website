---
name: testing-frame-chrome
description: Test the RTFCT 4-frame chrome architecture and mobile responsive behavior. Use when verifying frame dimensions, mobile control bar, nav overlay, or identity dropdown.
---

# Testing Frame Chrome

## Environment Setup

1. Run `npm run dev` to start the local dev server (port 3000)
2. Navigate to any page (e.g. `/product`) — frames render on ALL routes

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

Use Chrome DevTools device toolbar (Ctrl+Shift+M or F12 then toggle) to set viewport width below 1024px (e.g. 400px).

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
- Clicking any nav link closes the overlay
- Hamburger icon changes to X when overlay is open

### 3-Dot Menu (right icon in control bar)
- Click opens identity dropdown above the button
- Dropdown contains: LOGIN (href=/login)
- Dropdown background: Bone White `#f5f0e8`
- Only one menu open at a time (opening one closes the other)

## Key Files
- `components/GlobalFrame.tsx` — main frame layout component
- Responsive breakpoint: `lg:` (1024px) via Tailwind
- Mobile classes: `lg:hidden` for control bar, `hidden lg:block` for left nav, `hidden lg:flex` for right rail

## Devin Secrets Needed
None — testing is against localhost dev server with no auth required.
