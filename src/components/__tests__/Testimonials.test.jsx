import React from 'react'
import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Testimonials from '../Testimonials.jsx'

describe('Testimonials Component', () => {
  it('renders nothing when testimonials array is empty (no fake reviews)', () => {
    const { container } = render(<Testimonials lang="gu" />)
    expect(container.firstChild).toBeNull()
  })
})

