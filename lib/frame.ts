// Website frame geometry (px), copied from the Brand Center feed (frames.standard) by
// scripts/sync-frame.mjs. Do not edit by hand: change brand-center src/data/frames.ts,
// publish the feed, then run npm run frame:sync.
export const FRAME = {
  top: 96,
  bottom: 120,
  /** Bottom bar collapses below the desktop breakpoint. */
  bottomMobile: 64,
  left: 54,
  right: 54,
  /** Navigation bar under the top bar. */
  subBar: 36,
  /** Rail buttons are identical on both sides: seven slots of equal height. */
  railSlots: 7,
  /** Desktop breakpoint at which the left/right rails appear. */
  desktopMin: 1024,
} as const

/** 1px white hairline at 50% opacity — frames every chrome edge and every structural divider. */
export const HAIRLINE = 'rgba(255,255,255,0.5)'
