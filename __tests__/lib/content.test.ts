import {
  POSTS_PER_PAGE,
  extractToc,
  formatDate,
  getBlogPage,
  getBlogPageCount,
  getBlogPosts,
  getVertical,
  getVerticals,
  getWebinars,
  getWhitepaper,
  getWhitepapers,
} from '@/lib/content'

describe('markdown content layer', () => {
  it('extracts H2/H3 headings with rehype-slug compatible ids', () => {
    const toc = extractToc('# Title\n\n## The Discovery Problem\n\ntext\n\n### Sub Point\n\n```\n## fenced\n```\n')
    expect(toc).toEqual([
      { id: 'the-discovery-problem', text: 'The Discovery Problem', depth: 2 },
      { id: 'sub-point', text: 'Sub Point', depth: 3 },
    ])
  })

  it('formats dates as MON DD, YYYY in caps', () => {
    expect(formatDate('2026-01-07')).toBe('JAN 07, 2026')
  })

  it('publishes the four whitepapers in order with abstracts and bodies', () => {
    const papers = getWhitepapers()
    expect(papers).toHaveLength(4)
    expect(papers.map((paper) => paper.order)).toEqual([1, 2, 3, 4])
    for (const paper of papers) {
      expect(paper.abstract.length).toBeGreaterThan(80)
      expect(paper.html).toContain('<h2')
      expect(paper.toc.length).toBeGreaterThan(0)
    }
    expect(getWhitepaper('structural-compliance')?.title).toMatch(/structural compliance/i)
    expect(getWhitepaper('does-not-exist')).toBeUndefined()
  })

  it('publishes every vertical with US, EU, and global bodies', () => {
    const verticals = getVerticals()
    expect(verticals.length).toBeGreaterThanOrEqual(7)
    for (const vertical of verticals) {
      expect(vertical.regions.map((region) => region.key)).toEqual(['us', 'eu', 'global'])
    }
    expect(getVertical('healthcare')?.regions[0].html).toContain('<')
  })

  it('splits the webinar body into its slide script', () => {
    const [webinar] = getWebinars()
    expect(webinar.slides).toHaveLength(11)
    expect(webinar.slides[0].number).toBe('01')
  })

  it('paginates the blog newest first, ten per page', () => {
    const posts = getBlogPosts()
    expect(posts.length).toBeGreaterThan(POSTS_PER_PAGE)
    const dates = posts.map((post) => post.date)
    expect([...dates].sort().reverse()).toEqual(dates)
    expect(getBlogPage(1)).toHaveLength(POSTS_PER_PAGE)
    expect(getBlogPageCount()).toBe(Math.ceil(posts.length / POSTS_PER_PAGE))
  })
})
