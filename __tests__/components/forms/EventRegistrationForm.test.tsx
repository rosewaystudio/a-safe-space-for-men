import React from 'react'
import { screen, waitFor } from '@testing-library/react'
import { render } from '../../utils/test-utils'
import EventRegistrationForm from '@/components/forms/EventRegistrationForm'

const mockFetch = global.fetch as jest.Mock
const props = { eventTitle: 'Real Men Real Talk', eventDate: 'Thursday, April 16, 2026' }

const fillRequired = async (user: any) => {
  await user.type(screen.getByLabelText(/full name/i), 'John Smith')
  await user.type(screen.getByLabelText(/email address/i), 'john@example.com')
}

describe('EventRegistrationForm', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {})
  })

  it('is a Netlify form named event-registration with matching hidden fields', () => {
    const { container } = render(<EventRegistrationForm {...props} />)
    const form = container.querySelector('form')!
    expect(form).toHaveAttribute('name', 'event-registration')
    expect(form).toHaveAttribute('data-netlify', 'true')
    expect(container.querySelector('input[name="form-name"]')).toHaveValue('event-registration')
    expect(container.querySelector('input[name="event"]')).toHaveValue(`${props.eventTitle} - ${props.eventDate}`)
  })

  it('marks name, email and first-time as required', () => {
    render(<EventRegistrationForm {...props} />)
    expect(screen.getByLabelText(/full name/i)).toBeRequired()
    expect(screen.getByLabelText(/email address/i)).toBeRequired()
    expect(screen.getByLabelText(/first time attending/i)).toBeRequired()
    expect(screen.getByLabelText(/phone number/i)).not.toBeRequired()
  })

  it('posts url-encoded data to "/" (the Netlify runtime endpoint, not /_forms.html)', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true })
    const { user } = render(<EventRegistrationForm {...props} />)

    await fillRequired(user)
    await user.type(screen.getByLabelText(/phone number/i), '313-555-0100')
    await user.selectOptions(screen.getByLabelText(/first time attending/i), 'no')
    await user.type(screen.getByLabelText(/hear about us/i), 'Barbershop')
    await user.type(screen.getByLabelText(/questions or comments/i), 'See you there')
    await user.click(screen.getByRole('button', { name: /register for meeting/i }))

    await waitFor(() => expect(mockFetch).toHaveBeenCalledTimes(1))
    const [url, init] = mockFetch.mock.calls[0]
    expect(url).toBe('/')
    expect(init).toMatchObject({ method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })
    const body = new URLSearchParams(init.body)
    expect(body.get('form-name')).toBe('event-registration')
    expect(body.get('event')).toBe(`${props.eventTitle} - ${props.eventDate}`)
    expect(body.get('name')).toBe('John Smith')
    expect(body.get('email')).toBe('john@example.com')
    expect(body.get('phone')).toBe('313-555-0100')
    expect(body.get('firstTime')).toBe('no')
    expect(body.get('hearAboutUs')).toBe('Barbershop')
    expect(body.get('message')).toBe('See you there')
  })

  it('shows a confirmation naming the event after a successful submit', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true })
    const { user } = render(<EventRegistrationForm {...props} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: /register for meeting/i }))

    expect(await screen.findByRole('heading', { name: /you're registered/i })).toBeInTheDocument()
    expect(screen.getByText(new RegExp(`${props.eventTitle} on ${props.eventDate}`))).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /register/i })).not.toBeInTheDocument()
  })

  it('alerts and keeps the form when the server rejects the submission', async () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {})
    mockFetch.mockResolvedValueOnce({ ok: false })
    const { user } = render(<EventRegistrationForm {...props} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: /register for meeting/i }))

    await waitFor(() => expect(alertSpy).toHaveBeenCalledWith(expect.stringMatching(/error submitting your registration/i)))
    expect(screen.getByRole('button', { name: /register for meeting/i })).toBeEnabled()
    expect(screen.getByLabelText(/full name/i)).toHaveValue('John Smith')
  })

  it('alerts on a network failure', async () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {})
    mockFetch.mockRejectedValueOnce(new Error('offline'))
    const { user } = render(<EventRegistrationForm {...props} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: /register for meeting/i }))
    await waitFor(() => expect(alertSpy).toHaveBeenCalled())
  })

  it('disables the button and shows progress while submitting', async () => {
    let resolve!: (v: unknown) => void
    mockFetch.mockReturnValueOnce(new Promise(r => (resolve = r)))
    const { user } = render(<EventRegistrationForm {...props} />)
    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: /register for meeting/i }))
    expect(screen.getByRole('button', { name: /registering/i })).toBeDisabled()
    resolve({ ok: true })
    expect(await screen.findByRole('heading', { name: /you're registered/i })).toBeInTheDocument()
  })
})
