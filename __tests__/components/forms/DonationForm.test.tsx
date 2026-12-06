import React from 'react'
import { screen, waitFor } from '@testing-library/react'
import { render } from '../../utils/test-utils'
import { axe, toHaveNoViolations } from 'jest-axe'
import { useSearchParams } from 'next/navigation'
import DonationForm from '@/components/forms/DonationForm'

expect.extend(toHaveNoViolations)

const mockFetch = global.fetch as jest.Mock
const CHECKOUT_ENDPOINT = '/api/stripe/create-checkout-session'

const okResponse = (body: unknown) => ({ ok: true, json: () => Promise.resolve(body) })
const errorResponse = (body: unknown) => ({ ok: false, json: () => Promise.resolve(body) })

const lastRequestBody = () => JSON.parse(mockFetch.mock.calls[0][1].body)

describe('DonationForm', () => {
  const originalLocation = window.location

  beforeEach(() => {
    ;(useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams('source=homepage-donation'))
    jest.spyOn(console, 'log').mockImplementation(() => {})
    jest.spyOn(console, 'error').mockImplementation(() => {})
    // Replace window.location so the Stripe redirect can be observed without jsdom navigation
    delete (window as any).location
    ;(window as any).location = { href: 'http://localhost/donate' }
  })

  afterEach(() => {
    ;(window as any).location = originalLocation
  })

  describe('One-time donations (default)', () => {
    it('shows the four preset amounts and a disabled Donate button', () => {
      render(<DonationForm />)
      ;['$25', '$50', '$100', '$250'].forEach(a => expect(screen.getByRole('button', { name: a })).toBeInTheDocument())
      expect(screen.getByRole('button', { name: /donate now/i })).toBeDisabled()
    })

    it('posts the selected amount, type and source to the checkout endpoint, then redirects to Stripe', async () => {
      mockFetch.mockResolvedValueOnce(okResponse({ url: 'https://checkout.stripe.com/test-session' }))
      const { user } = render(<DonationForm />)

      await user.click(screen.getByRole('button', { name: '$50' }))
      await user.click(screen.getByRole('button', { name: /donate now/i }))

      await waitFor(() => expect(window.location.href).toBe('https://checkout.stripe.com/test-session'))
      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(mockFetch.mock.calls[0][0]).toBe(CHECKOUT_ENDPOINT)
      expect(mockFetch.mock.calls[0][1]).toMatchObject({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      expect(lastRequestBody()).toEqual({ amount: 50, donationType: 'one-time', source: 'homepage-donation' })
    })

    it('uses a custom amount and clears the preset selection', async () => {
      mockFetch.mockResolvedValueOnce(okResponse({ url: 'https://checkout.stripe.com/x' }))
      const { user } = render(<DonationForm />)

      await user.click(screen.getByRole('button', { name: '$25' }))
      await user.type(screen.getByPlaceholderText(/custom one-time amount/i), '37.50')
      await user.click(screen.getByRole('button', { name: /donate now/i }))

      await waitFor(() => expect(mockFetch).toHaveBeenCalled())
      expect(lastRequestBody().amount).toBe(37.5)
    })

    it('falls back to source "direct" when no source param is present', async () => {
      ;(useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams())
      mockFetch.mockResolvedValueOnce(okResponse({ url: 'https://checkout.stripe.com/x' }))
      const { user } = render(<DonationForm />)

      await user.click(screen.getByRole('button', { name: '$100' }))
      await user.click(screen.getByRole('button', { name: /donate now/i }))

      await waitFor(() => expect(mockFetch).toHaveBeenCalled())
      expect(lastRequestBody().source).toBe('direct')
    })

    it('keeps Donate disabled for zero or empty custom amounts', async () => {
      const { user } = render(<DonationForm />)
      const input = screen.getByPlaceholderText(/custom one-time amount/i)
      await user.type(input, '0')
      expect(screen.getByRole('button', { name: /donate now/i })).toBeDisabled()
      await user.clear(input)
      expect(screen.getByRole('button', { name: /donate now/i })).toBeDisabled()
    })

    it('shows a minimum-amount error for amounts under $1', async () => {
      const { user } = render(<DonationForm />)
      await user.type(screen.getByPlaceholderText(/custom one-time amount/i), '0.5')
      await user.click(screen.getByRole('button', { name: /donate now/i }))
      expect(screen.getByText(/minimum donation amount is \$1/i)).toBeInTheDocument()
      expect(mockFetch).not.toHaveBeenCalled()
    })
  })

  describe('Monthly donations', () => {
    it('switches to sustainer amounts and sends donationType "monthly"', async () => {
      mockFetch.mockResolvedValueOnce(okResponse({ url: 'https://checkout.stripe.com/m' }))
      const { user } = render(<DonationForm />)

      await user.click(screen.getByRole('button', { name: /^monthly$/i }))
      ;['$15/mo', '$25/mo', '$50/mo'].forEach(a => expect(screen.getByRole('button', { name: a })).toBeInTheDocument())

      await user.click(screen.getByRole('button', { name: '$25/mo' }))
      await user.click(screen.getByRole('button', { name: /become a sustainer/i }))

      await waitFor(() => expect(mockFetch).toHaveBeenCalled())
      expect(lastRequestBody()).toMatchObject({ amount: 25, donationType: 'monthly' })
    })

    it('accepts a custom monthly amount and can switch back to one-time', async () => {
      const { user } = render(<DonationForm />)
      await user.click(screen.getByRole('button', { name: /^monthly$/i }))
      await user.type(screen.getByPlaceholderText(/custom monthly amount/i), '40')
      expect(screen.getByRole('button', { name: /become a sustainer/i })).toBeEnabled()
      await user.click(screen.getByRole('button', { name: /^one-time$/i }))
      expect(screen.getByRole('button', { name: /donate now/i })).toBeInTheDocument()
    })
  })

  describe('Error handling', () => {
    it('shows the server error message and re-enables the form', async () => {
      mockFetch.mockResolvedValueOnce(errorResponse({ error: 'Stripe is unavailable' }))
      const { user } = render(<DonationForm />)

      await user.click(screen.getByRole('button', { name: '$25' }))
      await user.click(screen.getByRole('button', { name: /donate now/i }))

      expect(await screen.findByText('Stripe is unavailable')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /donate now/i })).toBeEnabled()
      expect(window.location.href).toBe('http://localhost/donate')
    })

    it('uses a generic message when the server error has no detail', async () => {
      mockFetch.mockResolvedValueOnce(errorResponse({}))
      const { user } = render(<DonationForm />)
      await user.click(screen.getByRole('button', { name: '$25' }))
      await user.click(screen.getByRole('button', { name: /donate now/i }))
      expect(await screen.findByText(/failed to create checkout session/i)).toBeInTheDocument()
    })

    it('reports a missing checkout URL instead of redirecting', async () => {
      mockFetch.mockResolvedValueOnce(okResponse({}))
      const { user } = render(<DonationForm />)
      await user.click(screen.getByRole('button', { name: '$25' }))
      await user.click(screen.getByRole('button', { name: /donate now/i }))
      expect(await screen.findByText(/no checkout url returned/i)).toBeInTheDocument()
      expect(window.location.href).toBe('http://localhost/donate')
    })

    it('handles a network failure', async () => {
      mockFetch.mockRejectedValueOnce('offline')
      const { user } = render(<DonationForm />)
      await user.click(screen.getByRole('button', { name: '$25' }))
      await user.click(screen.getByRole('button', { name: /donate now/i }))
      expect(await screen.findByText(/an error occurred/i)).toBeInTheDocument()
    })

    it('clears the error when a new amount is chosen', async () => {
      mockFetch.mockResolvedValueOnce(errorResponse({ error: 'Declined' }))
      const { user } = render(<DonationForm />)
      await user.click(screen.getByRole('button', { name: '$25' }))
      await user.click(screen.getByRole('button', { name: /donate now/i }))
      await screen.findByText('Declined')
      await user.click(screen.getByRole('button', { name: '$50' }))
      expect(screen.queryByText('Declined')).not.toBeInTheDocument()
    })
  })

  it('shows Processing and disables controls while the request is in flight', async () => {
    let resolve!: (v: unknown) => void
    mockFetch.mockReturnValueOnce(new Promise(r => (resolve = r)))
    const { user } = render(<DonationForm />)
    await user.click(screen.getByRole('button', { name: '$25' }))
    await user.click(screen.getByRole('button', { name: /donate now/i }))

    expect(screen.getByRole('button', { name: /processing/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: '$50' })).toBeDisabled()
    resolve(okResponse({ url: 'https://checkout.stripe.com/x' }))
    await waitFor(() => expect(window.location.href).toBe('https://checkout.stripe.com/x'))
  })

  it('has no detectable axe violations', async () => {
    const { container } = render(<DonationForm />)
    expect(await axe(container, { rules: { 'color-contrast': { enabled: false } } })).toHaveNoViolations()
  })
})
