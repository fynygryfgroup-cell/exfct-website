import type { MetadataRoute } from "next"
import { getBlogPageCount, getBlogPosts, getDocketEntries, getWebinars, getWhitepapers } from "@/lib/content"

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://exfct.com").replace(/\/$/, "")

// All publicly crawlable routes. Utility/redirect-only paths (e.g. /demo) and
// internal test pages are intentionally excluded.
const ROUTES = [
  "/",
  "/about",
  "/product",
  "/vision",
  "/plans",
  "/partners",
  "/engagement",
  "/verticals",
  "/verticals/finance",
  "/verticals/healthcare",
  "/verticals/legal",
  "/verticals/government",
  "/verticals/human-resources",
  "/roadmap",
  "/coverage",
  "/coverage/us",
  "/coverage/eu",
  "/regulatory-feed",
  "/exposure",
  "/clearance",
  "/resources",
  "/resources/docket",
  "/why-exfct",
  "/contact",
  "/product/exfct",
  "/product/vlt",
  "/product/clearance",
  "/product/record",
  "/product/tribunal",
  "/zero-contact",
  "/how-to/onboarding",
  "/how-to/portal",
  "/how-to/integration-path",
  "/how-to/civitas-gaas-vs-saas",
  "/how-to/provisioning",
  "/changelog",
  "/supermenu",
  "/login",
  "/legal/terms",
  "/legal/privacy",
  "/legal/aup",
  "/legal/msa",
  "/legal/partner-agreement",
  "/legal/dpa",
  "/legal/sla",
  "/trust/security",
  "/trust/subprocessors",
  "/founders-pass",
]

// Resource routes are derived from the canonical markdown under /content.
function resourceRoutes(): string[] {
  const routes = ["/resources/whitepapers", "/resources/blog"]
  routes.push(...getWhitepapers().map((paper) => `/resources/whitepapers/${paper.slug}`))
  routes.push(...getWebinars().map((webinar) => `/resources/webinars/${webinar.slug}`))
  routes.push(...getBlogPosts().map((post) => `/resources/blog/${post.slug}`))
  for (let page = 2; page <= getBlogPageCount(); page += 1) routes.push(`/resources/blog/page/${page}`)
  routes.push(...getDocketEntries().map((entry) => `/resources/docket/${entry.slug}`))
  return routes
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [...ROUTES, ...resourceRoutes()].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }))
}
