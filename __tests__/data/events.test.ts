import { events, getUpcomingEventsForHome } from '@/data/events'
import type { Event } from '@/types/events'

const make = (id: number, date: string, recurring = false): Event => ({
  id,
  title: `Event ${id}`,
  description: 'd',
  date,
  time: '6 PM',
  location: 'Detroit',
  locationType: 'in-person',
  category: 'community',
  cost: 'Free',
  tags: [],
  recurring,
})

describe('events data', () => {
  it('every event has the required fields and a valid ISO date', () => {
    events.forEach(e => {
      expect(e.title).toBeTruthy()
      expect(e.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(new Date(e.date).getTime())).toBe(false)
    })
  })

  it('event ids are unique', () => {
    const ids = events.map(e => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('registration links, when present, use https', () => {
    events.filter(e => e.registrationLink).forEach(e => expect(e.registrationLink).toMatch(/^https:\/\//))
  })
})

describe('getUpcomingEventsForHome', () => {
  const original = [...events]

  afterEach(() => {
    events.splice(0, events.length, ...original)
    jest.useRealTimers()
  })

  const setEvents = (list: Event[]) => events.splice(0, events.length, ...list)

  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2026-06-01T12:00:00Z'))
  })

  it('returns up to two future events in date order, excluding past ones', () => {
    setEvents([make(1, '2026-09-01'), make(2, '2026-05-01'), make(3, '2026-07-01'), make(4, '2026-12-01')])
    expect(getUpcomingEventsForHome().map(e => e.id)).toEqual([3, 1])
  })

  it('puts the recurring event first', () => {
    setEvents([make(1, '2026-07-01'), make(2, '2020-01-01', true), make(3, '2026-08-01')])
    expect(getUpcomingEventsForHome().map(e => e.id)).toEqual([2, 1, 3])
  })

  it('returns an empty list when everything is in the past', () => {
    setEvents([make(1, '2026-01-01'), make(2, '2025-01-01')])
    expect(getUpcomingEventsForHome()).toEqual([])
  })
})
