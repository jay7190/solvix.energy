import { describe, it, expect, vi, beforeEach } from 'vitest'
import submitLead, { buildWhatsAppLeadMessage } from '../submitLead.js'

describe('Lead Submission Handler', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('builds a comprehensive WhatsApp message containing all lead details', () => {
    const fields = {
      name: 'Ramesh Patel',
      mobile: '9876543210',
      city: 'Surat',
      type: 'residential',
      bill: '3500',
      message: 'Interested in 3 kW system on RCC roof',
    }

    const message = buildWhatsAppLeadMessage(fields)
    expect(message).toContain('Ramesh Patel')
    expect(message).toContain('9876543210')
    expect(message).toContain('Surat')
    expect(message).toContain('Residential (Home Rooftop / ઘર વપરાશ)')
    expect(message).toContain('₹3500')
    expect(message).toContain('Interested in 3 kW system on RCC roof')
    expect(message).toContain('solvix.energy')
  })

  it('omits optional fields when they are empty', () => {
    const fields = {
      name: 'Priya Shah',
      mobile: '9123456789',
      city: 'Hazira',
      type: 'industrial',
      bill: '',
      message: '',
    }

    const message = buildWhatsAppLeadMessage(fields)
    expect(message).toContain('Priya Shah')
    expect(message).not.toContain('Monthly Bill')
    expect(message).not.toContain('Message:')
  })

  it('opens WhatsApp with proper URL and number', () => {
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null)

    const fields = {
      name: 'Anil Desai',
      mobile: '9988776655',
      city: 'Navsari',
      type: 'commercial',
    }

    const url = submitLead(fields, '919727976600')
    expect(url).toContain('https://wa.me/919727976600?text=')
    expect(windowOpenSpy).toHaveBeenCalledWith(url, '_blank', 'noopener,noreferrer')
  })
})

