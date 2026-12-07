import React from 'react'
import { screen, within } from '@testing-library/react'
import { render } from '../utils/test-utils'
import HomePage, { generateMetadata } from '@/app/page'
import { getUpcomingEventsForHome } from '@/data/events'
import type { Event } from '@/types/events'

jest.mock('@/data/events', () => ({
  ...jest.requireActual('@/data/events'),
  getUpcomingEventsForHome: jest.fn(),
}))
const mockUpcoming = getUpcomingEventsForHome as jest.MockedFunction<typeof getUpcomingEventsForHome>

const sampleEvent: Event = {
  id: 99,
  title: 'Test Support Circle',
  description: 'A test gathering',
  date: '2099-01-15',
  time: '6:00 PM - 8:00 PM',
  location: 'Test Barbershop, Detroit',
  locationType: 'in-person',
  category: 'support-group',
  cost: 'Free',
  tags: ['Support'],
}

const sectionByHeading = (name: RegExp) =>
  screen.getByRole('heading', { level: 2, name }).closest('section') as HTMLElement

describe('HomePage', () => {
  beforeEach(() => {
    mockUpcoming.mockReturnValue([sampleEvent])
  })

  describe('Structure', () => {
    it('has exactly one h1', () => {
      render(<HomePage />)
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    })

    it.each([
      /how we support you/i,
      /you're not alone/i,
      /this is for you if/i,
      /stories from our community/i,
      /upcoming events/i,
      /our partners/i,
      /support our mission/i,
    ])('renders the %s section', heading => {
      render(<HomePage />)
      expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument()
    })

    it('exposes a #donation anchor target', () => {
      const { container } = render(<HomePage />)
      expect(container.querySelector('section#donation')).not.toBeNull()
    })
  })

  describe('Hero calls to action', () => {
    it('links Join Our Community to /join and Start Here to /start-here', () => {
      render(<HomePage />)
      const hero = screen.getByRole('heading', { level: 1 }).closest('section') as HTMLElement
      expect(within(hero).getByRole('link', { name: /join our community/i })).toHaveAttribute('href', '/join')
      expect(within(hero).getByRole('link', { name: /start here/i })).toHaveAttribute('href', '/start-here')
    })
  })

  describe('Support types', () => {
    it('routes each "Learn More" card to its page', () => {
      render(<HomePage />)
      const links = within(sectionByHeading(/how we support you/i)).getAllByRole('link', { name: /learn more/i })
      expect(links.map(l => l.getAttribute('href'))).toEqual(['/join', '/find-support', '/about'])
    })
  })

  describe('Statistics', () => {
    it('renders three stats and a next-step link', () => {
      render(<HomePage />)
      const section = sectionByHeading(/you're not alone/i)
      expect(within(section).getAllByText(/^(75%|3x|1 in 5)$/)).toHaveLength(3)
      expect(within(section).getByRole('link', { name: /take the first step/i })).toHaveAttribute('href', '/start-here')
    })
  })

  describe('Testimonials', () => {
    it('renders each testimonial as a blockquote with an attribution', () => {
      render(<HomePage />)
      const section = sectionByHeading(/stories from our community/i)
      expect(section.querySelectorAll('blockquote')).toHaveLength(3)
      expect(section.querySelectorAll('cite')).toHaveLength(3)
    })
  })

  describe('Upcoming events', () => {
    it('renders each upcoming event as an article with date, time and location', () => {
      render(<HomePage />)
      const section = sectionByHeading(/upcoming events/i)
      const articles = within(section).getAllByRole('article')
      expect(articles).toHaveLength(1)
      const card = articles[0]
      expect(within(card).getByRole('heading', { level: 3, name: sampleEvent.title })).toBeInTheDocument()
      expect(card.querySelector('time')).toHaveTextContent(sampleEvent.date)
      expect(card).toHaveTextContent(sampleEvent.time)
      expect(card).toHaveTextContent(sampleEvent.location)
      expect(within(card).getByRole('link', { name: /learn more/i })).toHaveAttribute('href', '/events')
    })

    it('always links to the full events page', () => {
      render(<HomePage />)
      expect(
        within(sectionByHeading(/upcoming events/i)).getByRole('link', { name: /view all events/i })
      ).toHaveAttribute('href', '/events')
    })

    it('hides the whole section when there are no upcoming events', () => {
      mockUpcoming.mockReturnValue([])
      render(<HomePage />)
      expect(screen.queryByRole('heading', { name: /upcoming events/i })).not.toBeInTheDocument()
      expect(screen.queryAllByRole('article')).toHaveLength(0)
    })
  })

  describe('Partners', () => {
    it('opens every partner link in a new tab with rel=noopener', () => {
      render(<HomePage />)
      const links = within(sectionByHeading(/our partners/i)).getAllByRole('link')
      expect(links).toHaveLength(5)
      links.forEach(link => {
        expect(link.getAttribute('href')).toMatch(/^https:\/\//)
        expect(link).toHaveAttribute('target', '_blank')
        expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
      })
    })
  })

  describe('Donation', () => {
    it('routes the donate CTA with homepage source tracking', () => {
      render(<HomePage />)
      expect(
        within(sectionByHeading(/support our mission/i)).getByRole('link', { name: /donate/i })
      ).toHaveAttribute('href', '/donate?source=homepage-donation')
    })
  })

  describe('Metadata', () => {
    it('returns title, description and an Open Graph image', async () => {
      const meta = await generateMetadata()
      expect(meta.title).toMatch(/a safe space for men/i)
      expect(meta.description).toBeTruthy()
      expect(meta.openGraph?.url).toBe('https://asafespaceformen.org')
      expect(meta.openGraph?.images).toBeDefined()
    })
  })
})
