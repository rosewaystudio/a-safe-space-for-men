import React from 'react'
import { screen, within } from '@testing-library/react'
import { render } from '../utils/test-utils'
import { usePathname } from 'next/navigation'
import Header from '@/components/layout/Header'

const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>

const NAV_LINKS: Array<[string, string]> = [
  ['Home', '/'],
  ['About', '/about'],
  ['Start Here', '/start-here'],
  ['Find Support', '/find-support'],
  ['Join', '/join'],
  ['Events', '/events'],
]

const getDesktopNav = () => {
  // Desktop links live in the first link group inside <nav>; mobile menu is not rendered until opened
  return screen.getByRole('navigation')
}

describe('Header', () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue('/')
  })

  describe('Branding', () => {
    it('renders the logo image with descriptive alt text', () => {
      render(<Header />)
      expect(screen.getByRole('img', { name: /a safe space for men logo/i })).toBeInTheDocument()
    })

    it('links the logo block to the homepage', () => {
      render(<Header />)
      const logoLink = screen.getByRole('img', { name: /logo/i }).closest('a')
      expect(logoLink).toHaveAttribute('href', '/')
    })
  })

  describe('Desktop navigation', () => {
    it.each(NAV_LINKS)('links "%s" to %s', (label, href) => {
      render(<Header />)
      const link = within(getDesktopNav()).getByRole('link', { name: new RegExp(`^${label}$`, 'i') })
      expect(link).toHaveAttribute('href', href)
    })

    it('renders the Home item as an icon with an accessible text label', () => {
      render(<Header />)
      const home = screen.getByRole('link', { name: /^home$/i })
      expect(home.querySelector('.sr-only')).toHaveTextContent('Home')
      expect(home.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    })

    it('routes the Donate button with header-nav source tracking', () => {
      render(<Header />)
      expect(screen.getByRole('link', { name: /donate now/i })).toHaveAttribute(
        'href',
        '/donate?source=header-nav'
      )
    })

    it('does not render crisis resources in the header (they live in the footer)', () => {
      const { container } = render(<Header />)
      expect(container.querySelector('a[href^="tel:"]')).toBeNull()
      expect(container.querySelector('a[href^="sms:"]')).toBeNull()
    })
  })

  describe('Active state', () => {
    it('marks only Home active on "/"', () => {
      render(<Header />)
      expect(screen.getByRole('link', { name: /^home$/i }).className).toMatch(/text-emerald-600/)
      expect(screen.getByRole('link', { name: /^about$/i }).className).not.toMatch(/border-emerald-600/)
    })

    it('marks the matching section active on nested routes', () => {
      mockUsePathname.mockReturnValue('/events/register')
      render(<Header />)
      expect(screen.getByRole('link', { name: /^events$/i }).className).toMatch(/border-emerald-600/)
      expect(screen.getByRole('link', { name: /^about$/i }).className).not.toMatch(/border-emerald-600/)
    })
  })

  describe('Mobile menu', () => {
    it('starts closed with an accessible toggle', () => {
      render(<Header />)
      const toggle = screen.getByRole('button', { name: /open menu/i })
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      expect(screen.getAllByRole('link', { name: /donate now/i })).toHaveLength(1)
    })

    it('opens to show every nav link plus Donate, and updates the toggle label', async () => {
      const { user } = render(<Header />)
      await user.click(screen.getByRole('button', { name: /open menu/i }))

      const toggle = screen.getByRole('button', { name: /close menu/i })
      expect(toggle).toHaveAttribute('aria-expanded', 'true')

      for (const [label, href] of NAV_LINKS) {
        const matches = screen.getAllByRole('link', { name: new RegExp(`^${label}$`, 'i') })
        expect(matches).toHaveLength(2) // desktop + mobile
        matches.forEach(m => expect(m).toHaveAttribute('href', href))
      }
      const donate = screen.getAllByRole('link', { name: /donate now/i })
      expect(donate).toHaveLength(2)
      donate.forEach(d => expect(d).toHaveAttribute('href', '/donate?source=header-nav'))
    })

    it('closes when a mobile link is clicked', async () => {
      const { user } = render(<Header />)
      await user.click(screen.getByRole('button', { name: /open menu/i }))
      const mobileAbout = screen.getAllByRole('link', { name: /^about$/i })[1]
      await user.click(mobileAbout)
      expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute('aria-expanded', 'false')
      expect(screen.getAllByRole('link', { name: /^about$/i })).toHaveLength(1)
    })

    it('closes when the mobile Donate link is clicked', async () => {
      const { user } = render(<Header />)
      await user.click(screen.getByRole('button', { name: /open menu/i }))
      await user.click(screen.getAllByRole('link', { name: /donate now/i })[1])
      expect(screen.getAllByRole('link', { name: /donate now/i })).toHaveLength(1)
    })

    it('closes when the toggle is clicked again', async () => {
      const { user } = render(<Header />)
      await user.click(screen.getByRole('button', { name: /open menu/i }))
      await user.click(screen.getByRole('button', { name: /close menu/i }))
      expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument()
    })
  })
})
