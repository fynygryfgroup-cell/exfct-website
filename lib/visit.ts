/**
 * First-visit detection for the home page.
 *
 * Every arrival opens on the split slider; the marker only decides whether the
 * EXFCT intro plays in full or as a short curtain. It is a cookie rather than
 * localStorage so
 * it survives in browsers that partition or clear web storage more eagerly,
 * with localStorage as a fallback when cookies are refused.
 */
export const VISIT_COOKIE = 'rtfct_seen'
export const VISIT_MAX_AGE = 60 * 60 * 24 * 365

export function hasVisited(): boolean {
  if (typeof document === 'undefined') return false
  if (document.cookie.split('; ').some((c) => c.startsWith(`${VISIT_COOKIE}=1`))) return true
  try {
    return window.localStorage.getItem(VISIT_COOKIE) === '1'
  } catch {
    return false
  }
}

export function markVisited(): void {
  if (typeof document === 'undefined') return
  document.cookie = `${VISIT_COOKIE}=1; path=/; max-age=${VISIT_MAX_AGE}; SameSite=Lax`
  try {
    window.localStorage.setItem(VISIT_COOKIE, '1')
  } catch {
    /* cookies alone will have to do */
  }
}

