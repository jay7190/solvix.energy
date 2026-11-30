import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import QuoteForm from '../QuoteForm.jsx'

describe('QuoteForm Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renders all required form fields and labels', () => {
    render(<QuoteForm lang="gu" />)

    expect(screen.getByLabelText(/પૂરું નામ/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/મોબાઇલ નંબર/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/શહેર/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/ગ્રાહકનો પ્રકાર/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /વોટ્સએપ પર ક્વોટ મોકલો/i })).toBeInTheDocument()
  })

  it('shows validation errors when submitted empty', async () => {
    render(<QuoteForm lang="en" />)

    const submitBtn = screen.getByRole('button', { name: /Send via WhatsApp/i })
    fireEvent.click(submitBtn)

    expect(await screen.findByText(/Please enter your full name/i)).toBeInTheDocument()
    expect(await screen.findByText(/Please enter your mobile number/i)).toBeInTheDocument()
    expect(await screen.findByText(/Please enter your city or town/i)).toBeInTheDocument()
  })

  it('validates 10-digit Indian phone numbers', async () => {
    render(<QuoteForm lang="gu" />)

    const mobileInput = screen.getByLabelText(/મોબાઇલ નંબર/i)
    fireEvent.change(mobileInput, { target: { value: '12345' } })

    const submitBtn = screen.getByRole('button', { name: /વોટ્સએપ પર ક્વોટ મોકલો/i })
    fireEvent.click(submitBtn)

    expect(
      await screen.findByText(/કૃપા કરીને માન્ય 10 આંકડાનો ભારતીય મોબાઇલ નંબર લખો/i)
    ).toBeInTheDocument()
  })

  it('aborts silently if honeypot trap is filled by spambot', () => {
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    render(<QuoteForm lang="en" />)

    const honeypot = screen.getByLabelText(/Leave this field empty/i)
    fireEvent.change(honeypot, { target: { value: 'spam bot text' } })

    const submitBtn = screen.getByRole('button', { name: /Send via WhatsApp/i })
    fireEvent.click(submitBtn)

    expect(windowOpenSpy).not.toHaveBeenCalled()
  })

  it('submits successfully with valid data and opens WhatsApp', async () => {
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    render(<QuoteForm lang="en" />)

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Sanjay Kumar' } })
    fireEvent.change(screen.getByLabelText(/Mobile Number/i), { target: { value: '9825123456' } })
    fireEvent.change(screen.getByLabelText(/^City/i), { target: { value: 'Surat' } })

    const submitBtn = screen.getByRole('button', { name: /Send via WhatsApp/i })
    fireEvent.click(submitBtn)

    await waitFor(() => {
      expect(windowOpenSpy).toHaveBeenCalled()
      expect(screen.getByText(/Thank you! Your details are ready./i)).toBeInTheDocument()
    })
  })
})
