import { NextResponse, type NextRequest } from "next/server"

// Pre-launch gate: on the public domains only /early-access (plus the APIs and
// static assets it needs) is served; every other page redirects to it. The full
// site stays reviewable on the *.pages.dev preview addresses.
const GATED_HOSTS = new Set(["exfct.com", "www.exfct.com"])
const OPEN_PATHS = ["/early-access", "/privacy", "/api/webhook-proxy", "/api/plans"]
// Legacy RTFCT domains 301 to exfct.com (path and query kept).
const LEGACY_HOSTS = new Set(["rtfct.net", "www.rtfct.net"])

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase()
  if (LEGACY_HOSTS.has(host)) {
    const target = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://exfct.com")
    return NextResponse.redirect(target, 301)
  }
  if (!GATED_HOSTS.has(host)) return NextResponse.next()
  const { pathname } = request.nextUrl
  if (OPEN_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return NextResponse.next()
  const url = request.nextUrl.clone()
  url.pathname = "/early-access"
  url.search = ""
  return NextResponse.redirect(url, 307)
}

export const config = {
  matcher: ["/((?!_next/|assets/|fonts/|favicon|robots.txt|sitemap.xml|.*\\.[a-zA-Z0-9]+$).*)"],
}
