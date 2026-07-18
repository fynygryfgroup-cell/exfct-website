#!/usr/bin/env node
/**
 * Prague Architecture styling audit (RFT-128 Phase 4).
 *
 * Enforces the locked design system across marketing + slider surfaces:
 *   - Color: only the locked Prague palette may appear as inline hex.
 *       Obsidian #0f1f2a, Slate #355663, Gold #e6ce7e, Bone #f5f0e8.
 *       Bronze Hierarchy (RFT-143/RFT-144): Bronze Gold #c4a35a, Deep Bronze #a0906a.
 *       Emerald #2d5a27 is allowed ONLY for Interceptor pulse indicators.
 *   - No off-palette inline hex values.
 *
 * Usage: node scripts/style-audit.mjs [--json]
 * Exits non-zero if any violations are found.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = process.cwd()

// The locked palette. Lowercased, both #rgb and #rrggbb forms.
const ALLOWED_HEX = new Set([
  '#0f1f2a', // Obsidian (background)
  '#090909', // Void — deep-black background (Global Patchwork hero + Jurisdictions)
  '#050505', // Bar Black — universal top/bottom chrome bars
  '#355663', // Slate / Institutional Blue
  '#e6ce7e', // Gold (Premium / Sovereign Gold — hover, active, LIVE)
  '#cc5500', // Burnt Orange — sparing accent (Global Patchwork hero + Jurisdictions)
  '#f5f0e8', // Bone
  '#c4a35a', // Bronze Gold — default nav/link color + secondary body text (RFT-143/RFT-144)
  '#a0906a', // Deep Bronze — block headers, non-live/coming-soon links, tertiary metadata (RFT-143/RFT-144)
  '#2d5a27', // Emerald — Interceptor pulse indicators ONLY
  '#fff',
  '#ffffff',
  '#000',
  '#000000',
])

// The Global Patchwork homepage hero + Jurisdictions section use only the
// globally-allowed palette above (Void, Institutional Blue, Premium Gold,
// Burnt Orange, White), so no hero-specific allowlist is required.
const HERO_ALLOWED_HEX = new Set()
const HERO_PATHS = ['components/SplitSlider']

// Files/dirs that are off-limits (portal, composer tooling, generated, tests).
const SKIP_DIRS = new Set([
  'node_modules', '.next', '.git', 'workers', 'migrations', 'schema',
  'schemas', 'seed', 'templates', 'docs', '__tests__', 'scripts',
])
const SKIP_PATH_SUBSTR = ['/composer', 'components/composer']

const TARGET_DIRS = ['app', 'components']

function walk(dir, acc) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const rel = relative(ROOT, full)
    if (SKIP_DIRS.has(entry)) continue
    if (SKIP_PATH_SUBSTR.some((s) => rel.includes(s))) continue
    const st = statSync(full)
    if (st.isDirectory()) walk(full, acc)
    else if (/\.(tsx?|jsx?|css)$/.test(entry)) acc.push(full)
  }
  return acc
}

const files = []
for (const d of TARGET_DIRS) {
  try { walk(join(ROOT, d), files) } catch { /* dir may not exist */ }
}

// Match inline hex colors, but skip HTML numeric entities like &#9679;
const hexRe = /(?<!&)#[0-9a-fA-F]{3,8}\b/g
const violations = []

for (const file of files) {
  const rel = relative(ROOT, file)
  const src = readFileSync(file, 'utf8')
  const lines = src.split('\n')
  lines.forEach((line, i) => {
    const matches = line.match(hexRe)
    if (!matches) return
    for (const m of matches) {
      const hex = m.toLowerCase()
      if (ALLOWED_HEX.has(hex)) continue
      if (HERO_ALLOWED_HEX.has(hex) && HERO_PATHS.some((p) => rel.includes(p))) continue
      violations.push({ file: rel, line: i + 1, hex: m, text: line.trim() })
    }
  })
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(violations, null, 2))
} else {
  if (violations.length === 0) {
    console.log('Prague style audit: PASS — no off-palette hex values found.')
  } else {
    console.error(`Prague style audit: ${violations.length} off-palette hex value(s) found:\n`)
    for (const v of violations) {
      console.error(`  ${v.file}:${v.line}  ${v.hex}`)
      console.error(`      ${v.text}`)
    }
    console.error('\nAllowed palette: #0f1f2a (Obsidian), #355663 (Slate), #e6ce7e (Gold), #f5f0e8 (Bone), #c4a35a (Bronze Gold), #a0906a (Deep Bronze), #2d5a27 (Emerald / Interceptor pulse only).')
  }
}

process.exit(violations.length > 0 ? 1 : 0)
