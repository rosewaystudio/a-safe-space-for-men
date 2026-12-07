import React from 'react'
import { screen, within } from '@testing-library/react'
import { render } from '../utils/test-utils'
import Footer from '@/components/layout/Footer'

const getCrisisSection = () =>
  screen.getByRole('heading', { name: /24\/7 crisis support/i }).parentElement as HTMLElement

describe('Footer', () => {
  it('renders inside a contentinfo landmark', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  describe('Crisis resources (site-wide crisis access lives here)', () => {
    it('is the first block in the footer', () => {
      render(<Footer />)
      const footer = screen.getByRole('contentinfo')
      const firstLink = within(footer).getAllByRole('link')[0]
      expect(firstLink).toHaveAttribute('href', 'tel:988')
    })

    it('links to the 988 Suicide & Crisis Lifeline by phone', () => {
      render(<Footer />)
      expect(within(getCrisisSection()).getByRole('link', { name: /988/ })).toHaveAttribute('href', 'tel:988')
    })

    it('links to the Crisis Text Line with the HOME keyword', () => {
      render(<Footer />)
      expect(within(getCrisisSection()).getByRole('link', { name: /741741/ })).toHaveAttribute(
        'href',
        'sms:741741&body=HOME'
      )
    })

    it('links to 911 for emergencies', () => {
      render(<Footer />)
      expect(within(getCrisisSection()).getByRole('link', { name: /911/ })).toHaveAttribute('href', 'tel:911')
    })

    it('links to the full crisis resources page', () => {
      render(<Footer />)
      expect(within(getCrisisSection()).getByRole('link', { name: /all crisis resources/i })).toHaveAttribute(
        'href',
        '/start-here'
      )
    })
  })

  describe('Quick links', () => {
    it.each([
      ['About Us', '/about'],
      ['Start Here', '/start-here'],
      ['Join Community', '/join'],
      ['Find Support', '/find-support'],
      ['Events', '/events'],
    ])('links "%s" to %s', (label, href) => {
      render(<Footer />)
      const section = screen.getByRole('heading', { name: /quick links/i }).parentElement as HTMLElement
      expect(within(section).getByRole('link', { name: label })).toHaveAttribute('href', href)
    })
  })

  describe('Resources', () => {
    it('links internal resources to the right pages', () => {
      render(<Footer />)
      const section = screen.getByRole('heading', { name: /^resources$/i }).parentElement as HTMLElement
      expect(within(section).getByRole('link', { name: /assessments/i })).toHaveAttribute('href', '/start-here')
      expect(within(section).getByRole('link', { name: /find a therapist/i })).toHaveAttribute('href', '/find-support')
    })

    it('opens the Henry Ford partner link safely in a new tab', () => {
      render(<Footer />)
      const link = screen.getByRole('link', { name: /henry ford health/i })
      expect(link).toHaveAttribute('href', 'https://www.henryford.com/services/behavioral-health')
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
    })
  })

  describe('Contact', () => {
    it('provides a mailto link for the founder', () => {
      render(<Footer />)
      expect(screen.getByRole('link', { name: /william@asafespaceformen\.org/i })).toHaveAttribute(
        'href',
        'mailto:william@asafespaceformen.org'
      )
    })
  })

  describe('Social media', () => {
    it.each([
      ['Instagram', 'https://www.instagram.com/_safespaceformen/'],
      ['Facebook', 'https://www.facebook.com/profile.php?id=61571315221300'],
    ])('links %s with an accessible label, in a new tab', (label, href) => {
      render(<Footer />)
      const link = screen.getByRole('link', { name: label })
      expect(link).toHaveAttribute('href', href)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
    })
  })

  describe('Legal and credits', () => {
    it.each([
      ['Privacy Policy', '/privacy'],
      ['Terms of Service', '/terms'],
    ])('links the %s', (label, href) => {
      render(<Footer />)
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href)
    })

    it('links the nondiscrimination policy', () => {
      render(<Footer />)
      expect(screen.getByRole('link', { name: /nondiscrimination policy/i })).toHaveAttribute(
        'href',
        '/nondiscrimination'
      )
    })

    it('shows the current year in the copyright', () => {
      render(<Footer />)
      expect(screen.getByText(new RegExp(`©\\s*${new Date().getFullYear()}`))).toBeInTheDocument()
    })

    it('opens every external link in a new tab with rel=noopener', () => {
      render(<Footer />)
      const external = screen
        .getAllByRole('link')
        .filter(a => /^https?:\/\//.test(a.getAttribute('href') ?? ''))
      expect(external.length).toBeGreaterThan(0)
      external.forEach(a => {
        expect(a).toHaveAttribute('target', '_blank')
        expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'))
      })
    })
  })
})
