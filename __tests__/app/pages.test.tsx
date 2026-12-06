import React from 'react'
import { screen, within } from '@testing-library/react'
import { render } from '../utils/test-utils'
import { useSearchParams } from 'next/navigation'

import AboutPage, { metadata as aboutMeta } from '@/app/about/page'
import DonatePage, { metadata as donateMeta } from '@/app/donate/page'
import DonationSuccessPage from '@/app/donation-success/page'
import EventsRoute, { metadata as eventsMeta } from '@/app/events/page'
import EventRegisterPage, { metadata as registerMeta } from '@/app/events/register/page'
import FindSupportRoute, { metadata as findMeta } from '@/app/find-support/page'
import JoinRoute, { metadata as joinMeta } from '@/app/join/page'
import NondiscriminationPage from '@/app/nondiscrimination/page'
import StartHereRoute, { metadata as startMeta } from '@/app/start-here/page'
import { teamMembers } from '@/data/about-data'

const PAGES: Array<[string, React.ComponentType]> = [
  ['about', AboutPage],
  ['donate', DonatePage],
  ['donation-success', DonationSuccessPage],
  ['events', EventsRoute],
  ['events/register', EventRegisterPage],
  ['find-support', FindSupportRoute],
  ['join', JoinRoute],
  ['nondiscrimination', NondiscriminationPage],
  ['start-here', StartHereRoute],
]

describe('Route pages', () => {
  beforeEach(() => {
    ;(useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams())
    jest.spyOn(console, 'log').mockImplementation(() => {})
  })

  describe.each(PAGES)('/%s', (_route, Page) => {
    it('renders exactly one h1', () => {
      render(<Page />)
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    })

    it('has alt text on every image', () => {
      const { container } = render(<Page />)
      container.querySelectorAll('img').forEach(img => expect(img.getAttribute('alt')?.trim()).toBeTruthy())
    })

    it('opens external links in a new tab with rel=noopener', () => {
      render(<Page />)
      screen
        .queryAllByRole('link')
        .filter(a => /^https?:\/\//.test(a.getAttribute('href') ?? ''))
        .forEach(a => {
          expect(a).toHaveAttribute('target', '_blank')
          expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'))
        })
    })
  })

  it.each([
    ['about', aboutMeta],
    ['donate', donateMeta],
    ['events', eventsMeta],
    ['events/register', registerMeta],
    ['find-support', findMeta],
    ['join', joinMeta],
    ['start-here', startMeta],
  ])('/%s exports a title and description', (_route, meta) => {
    expect(meta.title).toBeTruthy()
    expect(meta.description).toBeTruthy()
  })

  describe('/about leadership bios', () => {
    it('renders a card for every team member', () => {
      render(<AboutPage />)
      teamMembers.forEach(m => expect(screen.getByRole('heading', { level: 3, name: m.name })).toBeInTheDocument())
    })

    it('opens and closes a biography', async () => {
      const { user } = render(<AboutPage />)
      await user.click(screen.getAllByRole('button', { name: /read biography/i })[0])
      const close = screen.getByRole('button', { name: /close biography/i })
      expect(close).toBeInTheDocument()
      await user.click(close)
      expect(screen.queryByRole('button', { name: /close biography/i })).not.toBeInTheDocument()
    })
  })

  describe('/donate', () => {
    it('renders the donation form and the EIN', () => {
      render(<DonatePage />)
      expect(screen.getByRole('heading', { name: /choose your support level/i })).toBeInTheDocument()
      expect(screen.getByText(/EIN: \d{2}-\d{7}/)).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute('href', '/')
    })
  })

  describe('/donation-success', () => {
    afterEach(() => window.history.pushState({}, '', '/'))

    it('shows donation details from the query string', async () => {
      window.history.pushState({}, '', '/donation-success?amount=50&frequency=monthly')
      render(<DonationSuccessPage />)
      expect(await screen.findByText('$50')).toBeInTheDocument()
      expect(screen.getByText(/monthly donation/i)).toBeInTheDocument()
    })

    it('omits the details block when no amount is present', () => {
      window.history.pushState({}, '', '/donation-success')
      render(<DonationSuccessPage />)
      expect(screen.queryByRole('heading', { name: /donation details/i })).not.toBeInTheDocument()
    })
  })

  describe('/events/register', () => {
    it('renders the registration form and a link back to events', () => {
      render(<EventRegisterPage />)
      expect(screen.getByRole('button', { name: /register for meeting/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /back to events/i })).toHaveAttribute('href', '/events')
    })
  })

  describe('/start-here', () => {
    it('puts 988 crisis access on the page', () => {
      const { container } = render(<StartHereRoute />)
      expect(container.querySelector('a[href="tel:988"]')).not.toBeNull()
    })
  })

  describe('/join', () => {
    it('embeds the join form', () => {
      const { container } = render(<JoinRoute />)
      expect(container.querySelector('form[name="join-us"]')).not.toBeNull()
    })
  })
})
