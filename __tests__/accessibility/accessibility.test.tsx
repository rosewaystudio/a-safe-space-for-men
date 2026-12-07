import React from 'react'
import { screen } from '@testing-library/react'
import { render } from '../utils/test-utils'
import { axe, toHaveNoViolations } from 'jest-axe'
import { usePathname, useSearchParams } from 'next/navigation'
import HomePage from '@/app/page'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import DonationForm from '@/components/forms/DonationForm'
import EventRegistrationForm from '@/components/forms/EventRegistrationForm'
import PrivacyPage from '@/app/privacy/page'
import TermsPage from '@/app/terms/page'

expect.extend(toHaveNoViolations)

// Color contrast needs real CSS (Tailwind isn't loaded in jsdom), so it's excluded here
const axeOptions = { rules: { 'color-contrast': { enabled: false } } }

describe('Accessibility', () => {
  beforeEach(() => {
    ;(usePathname as jest.Mock).mockReturnValue('/')
    ;(useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams())
  })

  describe('Automated axe checks', () => {
    it.each([
      ['Header', () => <Header />],
      ['Footer', () => <Footer />],
      ['HomePage', () => <HomePage />],
      ['EventRegistrationForm', () => <EventRegistrationForm eventTitle="Test" eventDate="Jan 1" />],
      ['PrivacyPage', () => <PrivacyPage />],
      ['TermsPage', () => <TermsPage />],
    ])('%s has no detectable violations', async (_name, ui) => {
      const { container } = render(ui())
      expect(await axe(container, axeOptions)).toHaveNoViolations()
    })
  })

  describe('Landmarks', () => {
    it('Header exposes a navigation landmark and Footer a contentinfo landmark', () => {
      render(
        <>
          <Header />
          <Footer />
        </>
      )
      expect(screen.getByRole('navigation')).toBeInTheDocument()
      expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    })
  })

  describe('Images', () => {
    it('every image on the home page and header has non-empty alt text', () => {
      const { container } = render(
        <>
          <Header />
          <HomePage />
        </>
      )
      container.querySelectorAll('img').forEach(img => {
        expect(img.getAttribute('alt')?.trim()).toBeTruthy()
      })
    })
  })

  describe('Keyboard access', () => {
    it('the 988 lifeline link is reachable by keyboard from the footer', async () => {
      const { user } = render(<Footer />)
      await user.tab()
      expect(screen.getByRole('link', { name: /988/ })).toHaveFocus()
    })

    it('the mobile menu toggle can be operated with the keyboard', async () => {
      const { user } = render(<Header />)
      const toggle = screen.getByRole('button', { name: /open menu/i })
      toggle.focus()
      await user.keyboard('{Enter}')
      expect(screen.getByRole('button', { name: /close menu/i })).toHaveAttribute('aria-expanded', 'true')
    })
  })

  describe('Forms', () => {
    it('every DonationForm button has an accessible name', () => {
      render(<DonationForm />)
      screen.getAllByRole('button').forEach(button => {
        expect(button).toHaveAccessibleName()
      })
    })

    it('every EventRegistrationForm field has a label', () => {
      render(<EventRegistrationForm eventTitle="Test" eventDate="Jan 1" />)
      ;['Full Name', 'Email Address', 'Phone Number', 'first time attending', 'hear about us', 'Questions or Comments'].forEach(
        label => expect(screen.getByLabelText(new RegExp(label, 'i'))).toBeInTheDocument()
      )
    })
  })
})
