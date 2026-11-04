#!/usr/bin/env node
/**
 * Template audit: every routed page must render through one of the three page
 * templates (components/templates: SectionHome / SubSection / InfoPage), either
 * directly or via a builder that uses them. Pages not yet migrated are listed in
 * LEGACY; the list may only shrink.
 *
 * Usage: node scripts/template-audit.mjs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const ROOT = process.cwd()
const BUILDERS = [
  '@/components/templates',
  '@/components/ProductDossier',
  '@/components/HowToPage',
  '@/components/SubPage',
  '@/components/brief',
  '@/components/legal/LegalDoc',
]
// Pages that are not content pages: the home deck and pure redirects.
const EXEMPT = new Set(['/'])
const LEGACY = new Set([
  // Migrated in the follow-up PRs; remove each entry as its page moves to a template.
  '/contact',
  '/coverage',
  '/engagement',
  '/interceptor',
  '/licensing',
  '/providence',
  '/resources',
  '/vanguard',
  '/verticals/government',
  '/verticals/hr',
  '/verticals',
  '/why-rtfct',
  '/commit',
  '/commit/processing',
  '/commit/success',
  '/docket/[slug]',
  '/docket',
  '/eu-coverage',
  '/evidence-docket',
  '/exposure',
  '/founder-pass',
  '/jurisdictions/european-union',
  '/jurisdictions/global-patchwork',
  '/jurisdictions',
  '/jurisdictions/united-kingdom',
  '/jurisdictions/united-states',
  '/legal/partner-agreement',
  '/login',
  '/partner/[id]',
  '/plans',
  '/product',
  '/resources/blog/[slug]',
  '/resources/blog/page/[page]',
  '/resources/blog',
  '/resources/industry/[slug]',
  '/resources/industry',
  '/resources/webinars/[slug]',
  '/resources/webinars',
  '/resources/whitepapers/[slug]',
  '/resources/whitepapers',
  '/roadmap',
  '/safe-harbor',
  '/supermenu',
  '/vision',
  '/white-label',
])

const pages = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (name === 'page.tsx') pages.push(p)
  }
}
walk(join(ROOT, 'app'))

const route = (file) =>
  '/' + relative(join(ROOT, 'app'), file).split(sep).slice(0, -1).filter((s) => !/^\(.*\)$/.test(s)).join('/')

const bad = []
let legacy = 0
for (const file of pages) {
  const r = route(file)
  const src = readFileSync(file, 'utf8')
  if (EXEMPT.has(r)) continue
  if (/\bredirect\(/.test(src) && !/<main\b/.test(src)) continue
  if (BUILDERS.some((b) => src.includes(`'${b}'`) || src.includes(`"${b}"`))) continue
  if (LEGACY.has(r)) { legacy++; continue }
  bad.push(r)
}

if (bad.length) {
  console.error(`Template audit: ${bad.length} page(s) not on a template:\n`)
  for (const r of bad) console.error(`  ${r}`)
  console.error('\nUse SectionHome / SubSection / InfoPage from components/templates (or add to LEGACY while migrating).')
  process.exit(1)
}
console.log(`Template audit: PASS — ${legacy} legacy page(s) left to migrate.`)
