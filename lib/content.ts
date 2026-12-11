// Markdown content layer for the RESOURCES section (RFT-127 Wave 02).
//
// Standing order: the MD files under /content are the canonical source. Pages
// render the MD; PDFs are generated from the same MD. Nothing here duplicates
// content in TSX.
//
// Node-only: consumed by server components and statically prerendered route
// handlers at build time.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeStringify from 'rehype-stringify'

export const CONTENT_ROOT = path.join(process.cwd(), 'content')

export interface TocEntry {
  id: string
  text: string
  depth: 2 | 3
}

export interface MarkdownDoc {
  slug: string
  /** Raw frontmatter. */
  data: Record<string, unknown>
  /** Raw markdown body (frontmatter stripped). */
  body: string
  /** Rendered HTML for the body. */
  html: string
  /** H2/H3 headings, in document order. */
  toc: TocEntry[]
  /** Whole-word count of the body, used for reading estimates. */
  words: number
}

export interface Whitepaper extends MarkdownDoc {
  title: string
  subtitle: string
  abstract: string
  published: string
  order: number
}

export interface BlogPost extends MarkdownDoc {
  title: string
  date: string
  category: string
  excerpt: string
}

export type VerticalStatus = 'live' | 'pending'
export type RegionKey = 'us' | 'eu' | 'global'

export interface VerticalRegion {
  key: RegionKey
  label: string
  flag: string
  html: string
  toc: TocEntry[]
  body: string
}

export interface Vertical {
  slug: string
  name: string
  status: VerticalStatus
  summary: string
  order: number
  regions: VerticalRegion[]
}

export interface WebinarSlide {
  number: string
  title: string
  html: string
}

export interface Webinar extends MarkdownDoc {
  title: string
  subtitle: string
  date: string
  duration: string
  presenter: string
  videoUrl: string | null
  slides: WebinarSlide[]
}

export const REGIONS: { key: RegionKey; label: string; flag: string }[] = [
  { key: 'us', label: 'United States', flag: 'US' },
  { key: 'eu', label: 'European Union', flag: 'EU' },
  { key: 'global', label: 'Global', flag: 'GLOBAL' },
]

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, { behavior: 'wrap' })
  .use(rehypeStringify)

export function renderMarkdown(body: string): string {
  return String(processor.processSync(body))
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

/** Extract H2/H3 headings for the table of contents (ids match rehype-slug). */
export function extractToc(body: string): TocEntry[] {
  const entries: TocEntry[] = []
  const seen = new Map<string, number>()
  let inFence = false
  for (const line of body.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line)
    if (!match) continue
    const text = match[2].replace(/[*_`]/g, '').trim()
    const base = slugifyHeading(text)
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    entries.push({
      id: count === 0 ? base : `${base}-${count}`,
      text,
      depth: match[1].length === 2 ? 2 : 3,
    })
  }
  return entries
}

export function countWords(body: string): number {
  return body.split(/\s+/).filter(Boolean).length
}

export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 220))
}

/** `MON DD, YYYY`, all caps — the locked resources date format. */
export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return iso.toUpperCase()
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .toUpperCase()
    .replace(/,/, ',')
}

function listMarkdown(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
}

function readDoc(file: string, slug: string): MarkdownDoc {
  const raw = fs.readFileSync(file, 'utf8')
  const { data, content } = matter(raw)
  return {
    slug,
    data: data as Record<string, unknown>,
    body: content,
    html: renderMarkdown(content),
    toc: extractToc(content),
    words: countWords(content),
  }
}

function str(data: Record<string, unknown>, key: string, fallback = ''): string {
  const value = data[key]
  if (typeof value === 'string') return value
  if (typeof value === 'number') return String(value)
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return fallback
}

function num(data: Record<string, unknown>, key: string, fallback: number): number {
  const value = data[key]
  return typeof value === 'number' ? value : fallback
}

// ---------------------------------------------------------------- whitepapers

export function getWhitepapers(): Whitepaper[] {
  const dir = path.join(CONTENT_ROOT, 'whitepapers')
  return listMarkdown(dir)
    .map((file) => {
      const doc = readDoc(path.join(dir, file), file.replace(/\.md$/, ''))
      return {
        ...doc,
        title: str(doc.data, 'title', doc.slug),
        subtitle: str(doc.data, 'subtitle'),
        abstract: str(doc.data, 'abstract'),
        published: str(doc.data, 'published'),
        order: num(doc.data, 'order', 99),
      }
    })
    .sort((a, b) => a.order - b.order)
}

export function getWhitepaper(slug: string): Whitepaper | undefined {
  return getWhitepapers().find((w) => w.slug === slug)
}

// --------------------------------------------------------------------- docket

export interface DocketEntry extends MarkdownDoc {
  title: string
  headline: string
  docketNumber: string
  docketDate: string
  category: string
  enforcementBody: string
  summary: string
  nextSlug: string
  nextTitle: string
}

export function getDocketEntries(): DocketEntry[] {
  const dir = path.join(CONTENT_ROOT, 'docket')
  return listMarkdown(dir)
    .map((file) => {
      const doc = readDoc(path.join(dir, file), file.replace(/\.md$/, ''))
      return {
        ...doc,
        title: str(doc.data, 'title', doc.slug),
        headline: str(doc.data, 'headline', str(doc.data, 'title', doc.slug)),
        docketNumber: str(doc.data, 'docketNumber'),
        docketDate: str(doc.data, 'docketDate'),
        category: str(doc.data, 'category', 'Statutory Autopsy'),
        enforcementBody: str(doc.data, 'enforcementBody'),
        summary: str(doc.data, 'summary'),
        nextSlug: str(doc.data, 'nextSlug'),
        nextTitle: str(doc.data, 'nextTitle'),
      }
    })
    .sort((a, b) => (a.docketNumber < b.docketNumber ? 1 : -1))
}

export function getDocketEntry(slug: string): DocketEntry | undefined {
  return getDocketEntries().find((entry) => entry.slug === slug)
}

// ------------------------------------------------------------------- industry

export function getVerticals(): Vertical[] {
  const dir = path.join(CONTENT_ROOT, 'industry')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((entry) => fs.statSync(path.join(dir, entry)).isDirectory())
    .map((slug) => {
      const verticalFile = path.join(dir, slug, 'vertical.md')
      const meta = fs.existsSync(verticalFile)
        ? matter(fs.readFileSync(verticalFile, 'utf8')).data as Record<string, unknown>
        : {}
      const regions: VerticalRegion[] = REGIONS.flatMap((region) => {
        const file = path.join(dir, slug, `${region.key}.md`)
        if (!fs.existsSync(file)) return []
        const doc = readDoc(file, `${slug}-${region.key}`)
        return [{ ...region, html: doc.html, toc: doc.toc, body: doc.body }]
      })
      return {
        slug,
        name: str(meta, 'name', slug),
        status: (str(meta, 'status', regions.length ? 'live' : 'pending') as VerticalStatus),
        summary: str(meta, 'summary'),
        order: num(meta, 'order', 99),
        regions,
      }
    })
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))
}

export function getVertical(slug: string): Vertical | undefined {
  return getVerticals().find((v) => v.slug === slug)
}

// ------------------------------------------------------------------- webinars

const SLIDE_HEADING = /^##\s+SLIDE\s+(\d+)\s*[—–-]\s*(.+?)\s*$/i

/** Split a webinar body into its `## SLIDE NN — Title` accordion sections. */
export function extractSlides(body: string): WebinarSlide[] {
  const lines = body.split('\n')
  const slides: WebinarSlide[] = []
  let current: { number: string; title: string; lines: string[] } | null = null
  for (const line of lines) {
    const match = SLIDE_HEADING.exec(line)
    if (match) {
      if (current) slides.push({ number: current.number, title: current.title, html: renderMarkdown(current.lines.join('\n')) })
      current = { number: match[1].padStart(2, '0'), title: match[2], lines: [] }
      continue
    }
    if (current) current.lines.push(line)
  }
  if (current) slides.push({ number: current.number, title: current.title, html: renderMarkdown(current.lines.join('\n')) })
  return slides
}

/** The narrative body of a webinar, excluding the slide script sections. */
function bodyBeforeSlides(body: string): string {
  const lines = body.split('\n')
  const index = lines.findIndex((line) => SLIDE_HEADING.test(line))
  return index === -1 ? body : lines.slice(0, index).join('\n')
}

export function getWebinars(): Webinar[] {
  const dir = path.join(CONTENT_ROOT, 'webinars')
  return listMarkdown(dir).map((file) => {
    const doc = readDoc(path.join(dir, file), file.replace(/\.md$/, ''))
    const intro = bodyBeforeSlides(doc.body)
    const videoUrl = str(doc.data, 'videoUrl')
    return {
      ...doc,
      html: renderMarkdown(intro),
      toc: extractToc(intro),
      title: str(doc.data, 'title', doc.slug),
      subtitle: str(doc.data, 'subtitle'),
      date: str(doc.data, 'date'),
      duration: str(doc.data, 'duration'),
      presenter: str(doc.data, 'presenter'),
      videoUrl: videoUrl || null,
      slides: extractSlides(doc.body),
    }
  })
}

export function getWebinar(slug: string): Webinar | undefined {
  return getWebinars().find((w) => w.slug === slug)
}

// ----------------------------------------------------------------------- blog

export const POSTS_PER_PAGE = 10

export function getBlogPosts(): BlogPost[] {
  const dir = path.join(CONTENT_ROOT, 'blog')
  return listMarkdown(dir)
    .map((file) => {
      const doc = readDoc(path.join(dir, file), file.replace(/\.md$/, ''))
      return {
        ...doc,
        title: str(doc.data, 'title', doc.slug),
        date: str(doc.data, 'date'),
        category: str(doc.data, 'category', 'Analysis'),
        excerpt: str(doc.data, 'excerpt'),
      }
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug)
}

export function getBlogPageCount(): number {
  return Math.max(1, Math.ceil(getBlogPosts().length / POSTS_PER_PAGE))
}

export function getBlogPage(page: number): BlogPost[] {
  const posts = getBlogPosts()
  return posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)
}
