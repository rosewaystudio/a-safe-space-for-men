import React from 'react'
import { screen, within } from '@testing-library/react'
import { render } from '../utils/test-utils'
import { usePathname, useSearchParams } from 'next/navigation'
import HomePage from '@/app/page'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const renderSite = () =>
  render(
    <>
      <Header />
      <main>
        <HomePage />
      </main>
      <Footer />
    </>
  )

// Every internal route the site actually ships (src/app)
const SHIPPED_ROUTES = [
  '/',
  '/about',
  '/donate',
  '/donation-success',
  '/events',
  '/events/register',
  '/find-support',
  '/join',
  '/nondiscrimination',
  '/start-here',
]

describe('Critical user journeys (Header + HomePage + Footer)', () => {
  beforeEach(() => {
    ;(usePathname as jest.Mock).mockReturnValue('/')
    ;(useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams())
  })

  it('a man in crisis can reach 988, the text line and 911 from the home page', () => {
    renderSite()
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: /988/ })).toHaveAttribute('href', 'tel:988')
    expect(within(footer).getByRole('link', { name: /741741/ })).toHaveAttribute('href', 'sms:741741&body=HOME')
    expect(within(footer).getByRole('link', { name: /911/ })).toHaveAttribute('href', 'tel:911')
  })

  it('a visitor can reach Start Here from the header, hero, stats section and footer', () => {
    renderSite()
    const startHere = screen.getAllByRole('link').filter(a => a.getAttribute('href') === '/start-here')
    expect(startHere.length).toBeGreaterThanOrEqual(4)
  })

  it('a visitor can reach Join from the header, hero and footer', () => {
    renderSite()
    const join = screen.getAllByRole('link').filter(a => a.getAttribute('href') === '/join')
    expect(join.length).toBeGreaterThanOrEqual(3)
  })

  it('every donate link carries a source parameter for attribution', () => {
    renderSite()
    const donate = screen.getAllByRole('link').filter(a => a.getAttribute('href')?.startsWith('/donate'))
    expect(donate.length).toBeGreaterThanOrEqual(2)
    donate.forEach(a => expect(a.getAttribute('href')).toMatch(/[?&]source=/))
  })

  it('header and footer agree on the core destinations', () => {
    renderSite()
    const nav = screen.getByRole('navigation')
    const footer = screen.getByRole('contentinfo')
    const hrefs = (el: HTMLElement) => new Set(within(el).getAllByRole('link').map(a => a.getAttribute('href')))
    const navHrefs = hrefs(nav)
    const footerHrefs = hrefs(footer)
    ;['/about', '/start-here', '/find-support', '/join', '/events'].forEach(route => {
      expect(navHrefs).toContain(route)
      expect(footerHrefs).toContain(route)
    })
  })

  it('header and home page internal links only point at routes that exist', () => {
    render(
      <>
        <Header />
        <HomePage />
      </>
    )
    const internal = screen
      .getAllByRole('link')
      .map(a => a.getAttribute('href') ?? '')
      .filter(h => h.startsWith('/'))
      .map(h => h.split(/[?#]/)[0])
    internal.forEach(path => expect(SHIPPED_ROUTES).toContain(path))
  })

  it('the mobile menu takes a visitor to a page and closes behind them', async () => {
    const { user } = renderSite()
    await user.click(screen.getByRole('button', { name: /open menu/i }))
    const mobileFindSupport = within(screen.getByRole('navigation')).getAllByRole('link', { name: /^find support$/i })[1]
    expect(mobileFindSupport).toHaveAttribute('href', '/find-support')
    await user.click(mobileFindSupport)
    expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute('aria-expanded', 'false')
  })
})
