// Routes that are NOT owned by the GlobalFrame chrome. These render their own
// chrome via app/(marketing)/layout.tsx. Routes surfaced in the GlobalFrame
// left-nav are intentionally excluded from this list so they render inside
// GlobalFrame (the sovereign frame).
export const GLOBAL_FRAME_EXCLUDED_ROUTES = [
  '/resources',
  '/interceptor',
  '/test-page',
]

export function isGlobalFrameExcluded(pathname: string): boolean {
  return GLOBAL_FRAME_EXCLUDED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + '/')
  )
}
