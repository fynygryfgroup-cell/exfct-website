import { EMPTY_ANSWERS, LAWS, assess, demoJurisdiction, planFor, type Answers } from '@/lib/exposure'

const today = new Date('2026-10-13T00:00:00Z')
const with_ = (p: Partial<Answers>): Answers => ({ ...EMPTY_ANSWERS, ...p })

describe('exposure assessment', () => {
  it('applies nothing until the visitor answers', () => {
    const e = assess(EMPTY_ANSWERS, today)
    expect(e.laws).toHaveLength(0)
    expect(e.score).toBe(0)
    expect(e.band).toBe('NONE')
  })

  it('EU hiring triggers the AI Act high-risk tier and GDPR Art. 22', () => {
    const ids = assess(with_({ regions: ['eu'], useCases: ['hiring'] }), today).laws.map((l) => l.id)
    expect(ids).toEqual(expect.arrayContaining(['eu-aia-high-risk', 'gdpr-art22']))
    expect(ids).not.toContain('nyc-ll144')
  })

  it('a prohibited practice is always critical', () => {
    const e = assess(with_({ regions: ['eu'], useCases: ['emotion-workplace'] }), today)
    expect(e.band).toBe('CRITICAL')
    expect(e.laws[0].id).toBe('eu-aia-prohibited')
  })

  it('marks in-force and upcoming dates against today', () => {
    const e = assess(with_({ regions: ['co', 'nyc'], useCases: ['hiring'] }), today)
    const co = e.laws.find((l) => l.id === 'co-sb26-189')!
    const nyc = e.laws.find((l) => l.id === 'nyc-ll144')!
    expect(co.inForce).toBe(false)
    expect(co.daysUntil).toBe(80)
    expect(nyc.inForce).toBe(true)
  })

  it('more systems raise the score and the suggested plan', () => {
    const one = assess(with_({ regions: ['eu'], useCases: ['credit'], systems: 1 }), today)
    const ten = assess(with_({ regions: ['eu'], useCases: ['credit'], systems: 10 }), today)
    expect(ten.score).toBeGreaterThan(one.score)
    expect(planFor(1).base).toBe('community_s')
    expect(planFor(4).base).toBe('fortress')
    expect(planFor(50).base).toBe('sovereign_vault')
  })

  it('every law carries a citation, an https source and a valid date', () => {
    for (const l of LAWS) {
      expect(l.citation.length).toBeGreaterThan(5)
      expect(l.source).toMatch(/^https:\/\//)
      expect(Number.isNaN(Date.parse(l.date))).toBe(false)
    }
    expect(new Set(LAWS.map((l) => l.id)).size).toBe(LAWS.length)
  })

  it('sends the matching jurisdiction to the prompt test', () => {
    expect(demoJurisdiction(with_({ regions: ['ca'] }))).toBe('US-CA')
    expect(demoJurisdiction(with_({ regions: ['uk', 'tx'] }))).toBe('UK')
    expect(demoJurisdiction(with_({ regions: ['tx'] }))).toBe('US')
  })
})
