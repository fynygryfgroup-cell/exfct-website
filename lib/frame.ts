// Canonical Prague frame dimensions (px). Every fixed chrome surface derives
// its geometry from these constants so the frame can never drift out of spec.
export const FRAME = {
  top: 96,
  bottom: 120,
  /** Bottom bar collapses below the desktop breakpoint. */
  bottomMobile: 64,
  left: 240,
  right: 72,
  subBar: 48,
  /** Desktop breakpoint at which the left/right rails appear. */
  desktopMin: 1024,
} as const

/** 1px white hairline at 15% opacity — frames every chrome edge. */
export const HAIRLINE = 'rgba(255,255,255,0.15)'
