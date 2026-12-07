import React from 'react'
import { screen, within } from '@testing-library/react'
import { render } from '../../utils/test-utils'
import EventsPage from '@/components/pages/EventsPage'
import { events } from '@/data/events'
import type { Event } from '@/types/events'

const make = (overrides: Partial<Event>): Event => ({
  id: 1,
  title: 'Barbershop Talk',
  description: 'Open conversation',
  date: '2099-03-01',
  time: '6 PM',
  location: 'Detroit',
  locationType: 'in-person',
  category: 'support-group',
  cost: 'Free',
  tags: ['Support'],
  ...overrides,
})

const fixtures: Event[] = [
  make({ id: 1, title: 'Barbershop Talk', category: 'support-group', tags: ['Anxiety'], recurring: true, date: '2000-06-01' }),
  make({ id: 2, title: 'Wellness Workshop', category: 'workshop', locationType: 'virtual', date: '2099-02-01',
    registrationLink: 'https://example.org/register' }),
  make({ id: 3, title: 'Community Day', category: 'community', locationType: 'hybrid', date: '2099-04-01' }),
  make({ id: 4, title: 'Old Awareness Walk', category: 'awareness', date: '2000-01-01' }),
]

const countText = () => screen.getByText(/^\d+ events?$/)

describe('EventsPage', () => {
  const original = [...events]
  beforeEach(() => events.splice(0, events.length, ...fixtures))
  afterAll(() => events.splice(0, events.length, ...original))

  it('renders one h1 and the current events by default, sorted by date', () => {
    render(<EventsPage />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(countText()).toHaveTextContent('3 events')
    const titles = screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent)
    expect(titles.slice(0, 3)).toEqual(['Barbershop Talk', 'Wellness Workshop', 'Community Day'])
  })

  it('hides past one-time events but keeps recurring ones', () => {
    render(<EventsPage />)
    expect(screen.queryByRole('heading', { level: 3, name: 'Old Awareness Walk' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Barbershop Talk' })).toBeInTheDocument()
  })

  it('filters by category', async () => {
    const { user } = render(<EventsPage />)
    await user.click(screen.getByRole('button', { name: /workshops/i }))
    expect(screen.getByRole('heading', { level: 2, name: /^workshops$/i })).toBeInTheDocument()
    expect(countText()).toHaveTextContent('1 event')
    expect(screen.getByRole('heading', { level: 3, name: 'Wellness Workshop' })).toBeInTheDocument()
  })

  it('searches titles, descriptions and tags (case-insensitive)', async () => {
    const { user } = render(<EventsPage />)
    await user.type(screen.getByPlaceholderText(/search events/i), 'ANXIETY')
    expect(countText()).toHaveTextContent('1 event')
    expect(screen.getByRole('heading', { level: 3, name: 'Barbershop Talk' })).toBeInTheDocument()
  })

  it('shows an empty state that links to /join when nothing matches', async () => {
    const { user } = render(<EventsPage />)
    await user.click(screen.getByRole('button', { name: /awareness/i }))
    expect(screen.getByRole('heading', { name: /no events found/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /join our community to stay updated/i })).toHaveAttribute('href', '/join')
  })

  it('labels recurring, virtual and hybrid events', () => {
    render(<EventsPage />)
    expect(screen.getByText(/recurring event/i)).toBeInTheDocument()
    expect(screen.getByText(/^virtual$/i)).toBeInTheDocument()
    expect(screen.getByText(/^hybrid$/i)).toBeInTheDocument()
  })

  it('links Register to the external registration page, or /join when none is set', () => {
    render(<EventsPage />)
    const register = screen.getAllByRole('link', { name: /^register$/i }).map(a => a.getAttribute('href'))
    expect(register).toEqual(['https://example.org/register', '/join'])
  })
})
