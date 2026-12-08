import {
  EMPTY_ANSWERS,
  LAWS,
  assess,
  demoJurisdiction,
  planFor,
  recommendArchitecture,
  type Answers,
} from '@/lib/exposure'
import { CLEARANCE_ADDON, RECORD_TIERS, TRIBUNAL_ADDON, yearlyOf } from '@/lib/plans'

const today = new Date('2026-10-13T00:00:00Z')
const withAnswers = (p: Partial<Answers>): Answers => ({ ...EMPTY_ANSWERS, ...p })
const tierMonthly = (base: string) => RECORD_TIERS.find((t) => t.base === base)!.monthly

describe('exposure assessment', () => {
  it('applies nothing until the visitor answers', () => {
    const e = assess(EMPTY_ANSWERS, today)
    expect(e.laws).toHaveLength(0)
    expect(e.score).toBe(0)
    expect(e.band).toBe('NONE')
    expect(e.recommendation.tier.base).toBe('emergent')
    expect(e.recommendation.monthly).toBe(tierMonthly('emergent'))
    expect(e.recommendation.yearly).toBe(yearlyOf(tierMonthly('emergent')))
  })

  it('EU hiring triggers the AI Act high-risk tier and GDPR Art. 22', () => {
    const ids = assess(withAnswers({ regions: ['eu'], useCases: ['hiring'] }), today).laws.map((l) => l.id)
    expect(ids).toEqual(expect.arrayContaining(['eu-aia-high-risk', 'gdpr-art22']))
    expect(ids).not.toContain('nyc-ll144')
  })

  it('a prohibited practice is always critical', () => {
    const e = assess(withAnswers({ regions: ['eu'], useCases: ['emotion-workplace'] }), today)
    expect(e.band).toBe('CRITICAL')
    expect(e.laws[0].id).toBe('eu-aia-prohibited')
  })

  it('marks in-force and upcoming dates against today', () => {
    const e = assess(withAnswers({ regions: ['co', 'nyc'], useCases: ['hiring'] }), today)
    const co = e.laws.find((l) => l.id === 'co-sb26-189')!
    const nyc = e.laws.find((l) => l.id === 'nyc-ll144')!
    expect(co.inForce).toBe(false)
    expect(co.daysUntil).toBe(80)
    expect(nyc.inForce).toBe(true)
  })

  it('more systems raise the score and the suggested plan', () => {
    const one = assess(withAnswers({ regions: ['eu'], useCases: ['credit'], systems: 1 }), today)
    const ten = assess(withAnswers({ regions: ['eu'], useCases: ['credit'], systems: 10 }), today)
    expect(ten.score).toBeGreaterThan(one.score)
    expect(planFor(1).base).toBe('emergent')
    expect(planFor(4).base).toBe('firm')
    expect(planFor(50).base).toBe('sovereign')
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
    expect(demoJurisdiction(withAnswers({ regions: ['ca'] }))).toBe('US-CA')
    expect(demoJurisdiction(withAnswers({ regions: ['uk', 'tx'] }))).toBe('UK')
    expect(demoJurisdiction(withAnswers({ regions: ['tx'] }))).toBe('US')
  })
})

describe('tier-trigger recommendation rules (Item 03.B.2)', () => {
  it('defaults to Emergent when no floor trigger is active', () => {
    const rec = recommendArchitecture(EMPTY_ANSWERS)
    expect(rec.tier.base).toBe('emergent')
    expect(rec.clearance).toBe(false)
    expect(rec.tribunal).toBe(false)
    expect(rec.monthly).toBe(tierMonthly('emergent'))
    expect(rec.yearly).toBe(yearlyOf(tierMonthly('emergent')))
    expect(rec.label).toBe('EMERGENT')
    expect(rec.plansHref).toBe('/plans?tier=emergent&clearance=false&tribunal=false')
  })

  // PRACTICE triggers
  it('triggers Practice for any 1 high-risk industry', () => {
    const rec = recommendArchitecture(withAnswers({ industries: ['healthcare'] }))
    expect(rec.tier.base).toBe('practice')
    expect(rec.monthly).toBe(tierMonthly('practice'))
    expect(rec.triggerBasis).toContain('high-risk industry')
  })

  it('triggers Practice for 2+ jurisdictions', () => {
    const rec = recommendArchitecture(withAnswers({ regions: ['tx', 'us-other'] }))
    expect(rec.tier.base).toBe('practice')
    expect(rec.triggerBasis).toContain('2+ active regulatory jurisdictions')
  })

  it('triggers Practice for 3+ AI systems', () => {
    const rec = recommendArchitecture(withAnswers({ systems: 3 }))
    expect(rec.tier.base).toBe('practice')
    expect(rec.triggerBasis).toContain('3+ AI systems')
  })

  it('triggers Practice for 250K–1M monthly interactions', () => {
    const rec = recommendArchitecture(withAnswers({ monthlyVolume: '250k-1m' }))
    expect(rec.tier.base).toBe('practice')
    expect(rec.triggerBasis).toContain('250K–1M monthly AI interactions')
  })

  // FIRM triggers
  it('triggers Firm for a high-risk Annex III / ADMT use case in a regulated jurisdiction', () => {
    const rec = recommendArchitecture(withAnswers({ regions: ['co'], useCases: ['hiring'] }))
    expect(rec.tier.base).toBe('firm')
    expect(rec.monthly).toBe(tierMonthly('firm'))
    expect(rec.triggerBasis).toContain('Annex III / ADMT')
  })

  it('triggers Firm for 5+ AI systems', () => {
    const rec = recommendArchitecture(withAnswers({ systems: 5 }))
    expect(rec.tier.base).toBe('firm')
    expect(rec.triggerBasis).toContain('5+ AI systems')
  })

  it('triggers Firm for 1M–3.5M monthly interactions', () => {
    const rec = recommendArchitecture(withAnswers({ monthlyVolume: '1m-3.5m' }))
    expect(rec.tier.base).toBe('firm')
    expect(rec.triggerBasis).toContain('1M–3.5M monthly AI interactions')
  })

  it('triggers Firm for fine-tune role', () => {
    const rec = recommendArchitecture(withAnswers({ roles: ['fine-tune'] }))
    expect(rec.tier.base).toBe('firm')
    expect(rec.triggerBasis).toContain('fine-tuning')
  })

  // ENTERPRISE triggers
  it('triggers Enterprise for multi-region regulated operations (EU + US) with a high-risk use case', () => {
    const rec = recommendArchitecture(withAnswers({ regions: ['eu', 'ca'], useCases: ['medical'] }))
    expect(rec.tier.base).toBe('enterprise')
    expect(rec.monthly).toBe(tierMonthly('enterprise'))
    expect(rec.triggerBasis).toContain('multi-region regulated operations')
  })

  it('triggers Enterprise for 10+ AI systems', () => {
    const rec = recommendArchitecture(withAnswers({ systems: 10 }))
    expect(rec.tier.base).toBe('enterprise')
    expect(rec.triggerBasis).toContain('10+ AI systems')
  })

  it('triggers Enterprise for 3.5M–10M monthly interactions', () => {
    const rec = recommendArchitecture(withAnswers({ monthlyVolume: '3.5m-10m' }))
    expect(rec.tier.base).toBe('enterprise')
    expect(rec.triggerBasis).toContain('3.5M–10M monthly AI interactions')
  })

  it('triggers Enterprise for frontier model training role', () => {
    const rec = recommendArchitecture(withAnswers({ roles: ['frontier'] }))
    expect(rec.tier.base).toBe('enterprise')
    expect(rec.triggerBasis).toContain('frontier model training')
  })

  // SOVEREIGN triggers
  it('triggers Sovereign for 10+ systems across Global (EU + UK + US) in Healthcare/Finance/Government', () => {
    const rec = recommendArchitecture(
      withAnswers({ regions: ['eu', 'uk', 'ca'], industries: ['finance'], systems: 10 }),
    )
    expect(rec.tier.base).toBe('sovereign')
    expect(rec.monthly).toBe(tierMonthly('sovereign'))
    expect(rec.triggerBasis).toContain('global (EU + UK + US)')
  })

  it('triggers Sovereign for 10M+ monthly interactions', () => {
    const rec = recommendArchitecture(withAnswers({ monthlyVolume: 'over-10m' }))
    expect(rec.tier.base).toBe('sovereign')
    expect(rec.triggerBasis).toContain('10M+ monthly AI interactions')
  })

  it('triggers Sovereign for Dedicated Single-Tenant isolation posture', () => {
    const rec = recommendArchitecture(withAnswers({ posture: 'sovereign-isolation' }))
    expect(rec.tier.base).toBe('sovereign')
    expect(rec.clearance).toBe(false)
    expect(rec.tribunal).toBe(false)
    expect(rec.monthly).toBe(tierMonthly('sovereign'))
    expect(rec.plansHref).toBe('/plans?tier=sovereign&clearance=false&tribunal=false')
  })

  // Posture add-on pricing from lib/plans.ts
  it('adds Clearance (+) pricing from lib/plans.ts when inline posture is selected', () => {
    const rec = recommendArchitecture(withAnswers({ systems: 5, posture: 'clearance-inline' }))
    const expectedMonthly = tierMonthly('firm') + CLEARANCE_ADDON.monthlyByBase.firm
    expect(rec.tier.base).toBe('firm')
    expect(rec.clearance).toBe(true)
    expect(rec.tribunal).toBe(false)
    expect(rec.monthly).toBe(expectedMonthly)
    expect(rec.yearly).toBe(yearlyOf(expectedMonthly))
    expect(rec.label).toBe('FIRM + CLEARANCE')
    expect(rec.plansHref).toBe('/plans?tier=firm&clearance=true&tribunal=false')
  })

  it('adds Clearance (+) + Tribunal pricing and enforces Firm minimum when Tribunal posture is selected', () => {
    const rec = recommendArchitecture(withAnswers({ posture: 'tribunal-agent' }))
    const expectedMonthly =
      tierMonthly('firm') + CLEARANCE_ADDON.monthlyByBase.firm + TRIBUNAL_ADDON.monthlyByBase.firm
    expect(rec.tier.base).toBe('firm')
    expect(rec.clearance).toBe(true)
    expect(rec.tribunal).toBe(true)
    expect(rec.monthly).toBe(expectedMonthly)
    expect(rec.yearly).toBe(yearlyOf(expectedMonthly))
    expect(rec.label).toBe('FIRM + CLEARANCE + TRIBUNAL')
    expect(rec.plansHref).toBe('/plans?tier=firm&clearance=true&tribunal=true')
  })

  it('includes Tribunal at $0 extra on Sovereign when 10M+ volume + Tribunal posture are selected', () => {
    const rec = recommendArchitecture(
      withAnswers({ monthlyVolume: 'over-10m', posture: 'tribunal-agent' }),
    )
    const expectedMonthly = tierMonthly('sovereign') + CLEARANCE_ADDON.monthlyByBase.sovereign
    expect(rec.tier.base).toBe('sovereign')
    expect(rec.clearance).toBe(true)
    expect(rec.tribunal).toBe(true)
    expect(rec.monthly).toBe(expectedMonthly)
    expect(rec.yearly).toBe(yearlyOf(expectedMonthly))
    expect(rec.label).toBe('SOVEREIGN + CLEARANCE + TRIBUNAL')
  })
})
