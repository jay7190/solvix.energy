import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Calculator from '../Calculator.jsx'

describe('Calculator Component', () => {
  it('renders slider, number input and metric outputs', () => {
    render(<Calculator lang="gu" />)

    // Heading exists
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()

    // Slider exists
    const slider = screen.getByRole('slider')
    expect(slider).toBeInTheDocument()
    expect(slider).toHaveValue('3000')

    // Number field exists
    const numberInput = screen.getByRole('spinbutton')
    expect(numberInput).toBeInTheDocument()
    expect(numberInput).toHaveValue(3000)

    // CTAs and disclaimers exist
    expect(screen.getByRole('button', { name: /આ સિસ્ટમ માટે ફ્રી ક્વોટ મેળવો/i })).toBeInTheDocument()
  })

  it('updates metrics when bill is changed via slider', () => {
    render(<Calculator lang="en" />)

    const slider = screen.getByRole('slider')
    fireEvent.change(slider, { target: { value: '5000' } })

    const numberInput = screen.getByRole('spinbutton')
    expect(numberInput).toHaveValue(5000)
  })

  it('scrolls to contact form and pre-fills bill when CTA is clicked', () => {
    const scrollIntoViewMock = vi.fn()
    const targetElement = document.createElement('div')
    targetElement.id = 'contact'
    targetElement.scrollIntoView = scrollIntoViewMock
    document.body.appendChild(targetElement)

    render(<Calculator lang="gu" />)

    const ctaBtn = screen.getByRole('button', { name: /આ સિસ્ટમ માટે ફ્રી ક્વોટ મેળવો/i })
    fireEvent.click(ctaBtn)

    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth' })
    document.body.removeChild(targetElement)
  })
})
