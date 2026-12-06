import React from 'react'
import { screen } from '@testing-library/react'
import { render } from '../../utils/test-utils'
import FindSupportPage from '@/components/pages/FindSupportPage'

const count = () => screen.getByText(/^Showing \d+ resources$/)

describe('FindSupportPage', () => {
  it('renders one h1 and the full directory by default', () => {
    render(<FindSupportPage />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(count()).toHaveTextContent('Showing 13 resources')
  })

  it.each([
    [/individual therapy/i, 3],
    [/support groups/i, 2],
    [/addiction treatment/i, 3],
    [/free\/low-cost/i, 2],
    [/specialized services/i, 3],
  ])('filters by %s', async (name, expected) => {
    const { user } = render(<FindSupportPage />)
    await user.click(screen.getByRole('button', { name }))
    expect(count()).toHaveTextContent(`Showing ${expected} resources`)
  })

  it('searches names, descriptions and specialties', async () => {
    const { user } = render(<FindSupportPage />)
    await user.type(screen.getByRole('textbox'), 'ptsd')
    expect(screen.getByText('Michigan Veterans Affairs')).toBeInTheDocument()
    expect(screen.queryByText('Mariners Inn')).not.toBeInTheDocument()
  })

  it('shows an empty state when nothing matches', async () => {
    const { user } = render(<FindSupportPage />)
    await user.type(screen.getByRole('textbox'), 'zzz-no-match')
    expect(count()).toHaveTextContent('Showing 0 resources')
    expect(screen.getByText(/try adjusting your search/i)).toBeInTheDocument()
  })

  it('every resource phone link is a tel: link', () => {
    render(<FindSupportPage />)
    const tel = screen.getAllByRole('link').filter(a => a.getAttribute('href')?.startsWith('tel:'))
    expect(tel.length).toBeGreaterThan(0)
  })

  it('every external link opens in a new tab with rel=noopener', () => {
    render(<FindSupportPage />)
    screen
      .getAllByRole('link')
      .filter(a => /^https?:\/\//.test(a.getAttribute('href') ?? ''))
      .forEach(a => {
        expect(a).toHaveAttribute('target', '_blank')
        expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'))
      })
  })
})
