import type { MetadataRoute } from "next"

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rtfct.net").replace(/\/$/, "")

// All publicly crawlable routes. Utility/redirect-only paths (e.g. /demo) and
// internal test pages are intentionally excluded.
const ROUTES = [
  "/",
  "/product",
  "/pricing",
  "/licensing",
  "/engagement",
  "/verticals",
  "/verticals/finance",
  "/verticals/healthcare",
  "/verticals/legal",
  "/verticals/government",
  "/verticals/hr",
  "/roadmap",
  "/coverage",
  "/eu-coverage",
  "/exposure",
  "/interceptor",
  "/resources",
  "/why-rtfct",
  "/contact",
  "/vanguard",
  "/product/rtfct",
  "/product/vlt",
  "/product/interceptor",
  "/product/roadmap-2-boundary",
  "/product/roadmap-3-civitas-heart",
  "/product/white-label",
  "/zero-contact",
  "/how-to/onboarding",
  "/how-to/portal",
  "/how-to/integration-path",
  "/how-to/civitas-gaas-vs-saas",
  "/how-to/provisioning",
  "/evidence-docket",
  "/changelog",
  "/supermenu",
  "/login",
  "/privacy",
  "/terms",
  "/cancellation",
  "/safe-harbor",
  "/msa",
  "/sla",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }))
}
