import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import Header from '../Header.jsx'

describe('Header Component', () => {
  const renderHeader = (lang = 'gu') =>
    render(
      <BrowserRouter>
        <Header lang={lang} />
      </BrowserRouter>
    )

  it('renders logo, navigation links, and CTA button', () => {
    renderHeader('gu')

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /હોમ/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /સેવાઓ/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /બચત કેલ્ક્યુલેટર/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /ફ્રી ક્વોટ મેળવો/i })).toBeInTheDocument()
  })

  it('provides crawlable language link between Gujarati and English', () => {
    renderHeader('gu')

    const langToggle = screen.getByTitle(/Switch to English/i)
    expect(langToggle).toBeInTheDocument()
    expect(langToggle).toHaveAttribute('href', '/en/')
  })

  it('toggles mobile menu on hamburger button click', () => {
    renderHeader('en')

    const hamburger = screen.getByRole('button', { name: /Open menu/i })
    expect(hamburger).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(hamburger)
    expect(hamburger).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(hamburger)
    expect(hamburger).toHaveAttribute('aria-expanded', 'false')
  })
})

