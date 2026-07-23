import {
  resolveWebhookBase,
  forwardToN8n,
  hasRequiredLeadFields,
  MSA,
} from '@/lib/provisioning'

describe('provisioning helpers', () => {
  const OLD_ENV = process.env

  beforeEach(() => {
    process.env = { ...OLD_ENV }
    delete process.env.N8N_WEBHOOK_URL
    delete process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL
  })

  afterAll(() => {
    process.env = OLD_ENV
  })

  describe('resolveWebhookBase', () => {
    it('falls back to the default helix instance', () => {
      expect(resolveWebhookBase()).toBe('https://helix.fynygryfgroup.com/webhook')
    })

    it('prefers the server-only N8N_WEBHOOK_URL and strips trailing slashes', () => {
      process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL = 'https://public.example.com/webhook'
      process.env.N8N_WEBHOOK_URL = 'https://server.example.com/webhook///'
      expect(resolveWebhookBase()).toBe('https://server.example.com/webhook')
    })

    it('falls back to the public var when the server var is unset', () => {
      process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL = 'https://public.example.com/webhook/'
      expect(resolveWebhookBase()).toBe('https://public.example.com/webhook')
    })
  })

  describe('hasRequiredLeadFields', () => {
    const full = { company: 'Acme', email: 'a@b.co', firstName: 'A', lastName: 'B' }

    it('accepts a complete lead', () => {
      expect(hasRequiredLeadFields(full)).toBe(true)
    })

    it('rejects missing, blank, or non-string fields', () => {
      expect(hasRequiredLeadFields({ ...full, email: '' })).toBe(false)
      expect(hasRequiredLeadFields({ ...full, company: '   ' })).toBe(false)
      expect(hasRequiredLeadFields({ ...full, firstName: undefined })).toBe(false)
      expect(hasRequiredLeadFields({ ...full, lastName: 42 })).toBe(false)
    })
  })

  describe('forwardToN8n', () => {
    const realFetch = globalThis.fetch

    afterEach(() => {
      globalThis.fetch = realFetch
    })

    it('posts JSON to the resolved path and reports ok', async () => {
      process.env.N8N_WEBHOOK_URL = 'https://relay.example.com/webhook'
      const fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 200 })
      globalThis.fetch = fetchMock as unknown as typeof fetch

      const res = await forwardToN8n('/rtfct-commit', { plan_code: 'forensic_yearly' })

      expect(res).toEqual({ ok: true, status: 200 })
      expect(fetchMock).toHaveBeenCalledWith(
        'https://relay.example.com/webhook/rtfct-commit',
        expect.objectContaining({ method: 'POST' })
      )
    })

    it('swallows network errors and reports not-ok', async () => {
      globalThis.fetch = jest.fn().mockRejectedValue(new Error('boom')) as unknown as typeof fetch
      const res = await forwardToN8n('founder-pass', {})
      expect(res).toEqual({ ok: false, status: 0 })
    })
  })

  describe('MSA content', () => {
    it('exposes the CIVITAS party and non-empty sections', () => {
      expect(MSA.party).toContain('CIVITAS')
      expect(MSA.sections.length).toBeGreaterThan(0)
      MSA.sections.forEach((s) => {
        expect(s.heading.length).toBeGreaterThan(0)
        expect(s.body.length).toBeGreaterThan(0)
      })
    })
  })
})
