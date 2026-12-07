import robots from '@/app/robots'
import sitemap from '@/app/sitemap'

describe('robots.ts', () => {
  it('allows crawling, blocks /api/, and points to the sitemap', () => {
    const r = robots()
    const rules = Array.isArray(r.rules) ? r.rules[0] : r.rules
    expect(rules.userAgent).toBe('*')
    expect(rules.allow).toBe('/')
    expect(rules.disallow).toContain('/api/')
    expect(r.sitemap).toBe('https://asafespaceformen.org/sitemap.xml')
  })
})

describe('sitemap.ts', () => {
  const entries = sitemap()
  const urls = entries.map(e => e.url)

  it('lists every public page on the canonical host', () => {
    ;['', '/about', '/donate', '/events', '/find-support', '/join', '/nondiscrimination', '/start-here', '/privacy', '/terms'].forEach(p =>
      expect(urls).toContain(`https://asafespaceformen.org${p}`)
    )
  })

  it('excludes transactional pages', () => {
    expect(urls.some(u => u.includes('donation-success'))).toBe(false)
    expect(urls.some(u => u.includes('/events/register'))).toBe(false)
  })

  it('has unique URLs and valid priorities', () => {
    expect(new Set(urls).size).toBe(urls.length)
    entries.forEach(e => {
      expect(e.priority).toBeGreaterThan(0)
      expect(e.priority).toBeLessThanOrEqual(1)
    })
  })
})
