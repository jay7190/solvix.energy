import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Faq from '../Faq.jsx'
import faqs from '../../data/faq.js'

describe('FAQ Component', () => {
  it('renders all 10 frequently asked questions', () => {
    render(<Faq lang="gu" />)

    expect(screen.getByRole('heading', { level: 2, name: /વારંવાર પૂછાતા પ્રશ્નો/i })).toBeInTheDocument()

    // Verify questions are listed
    faqs.forEach((faq) => {
      expect(screen.getByText(faq.gu.q)).toBeInTheDocument()
    })
  })

  it('toggles accordion items when clicked', () => {
    render(<Faq lang="en" />)

    const secondQuestionBtn = screen.getByRole('button', { name: new RegExp(faqs[1].en.q, 'i') })
    expect(secondQuestionBtn).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(secondQuestionBtn)
    expect(secondQuestionBtn).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(secondQuestionBtn)
    expect(secondQuestionBtn).toHaveAttribute('aria-expanded', 'false')
  })
})

