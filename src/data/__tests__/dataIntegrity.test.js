import { describe, it, expect } from 'vitest'
import translations from '../translations.js'
import SITE from '../site.js'
import faqs from '../faq.js'
import projects from '../projects.js'

describe('Data Integrity & Business Details Tests', () => {
  it('site.js contains exact business details matching specification', () => {
    expect(SITE.name).toBe('Solvix Renewable Energy')
    expect(SITE.tagline.en).toBe("Harnessing Nature's Power")
    expect(SITE.tagline.gu).toBe('કુદરતની શક્તિનો ઉપયોગ')
    expect(SITE.url).toBe('https://solvix.energy')
    expect(SITE.whatsapp).toBe('919727976600')

    // Exact phones
    const phoneNumbers = SITE.phones.map((p) => p.number)
    expect(phoneNumbers).toContain('+919727976600')
    expect(phoneNumbers).toContain('+917359757790')

    // Exact address
    expect(SITE.address.street).toBe('A-38, MTC, Hazira Road')
    expect(SITE.address.city).toBe('Surat')
    expect(SITE.address.pin).toBe('394150')
    expect(SITE.address.state).toBe('Gujarat')

    // Service areas
    expect(SITE.serviceAreas).toEqual([
      'Surat',
      'Hazira',
      'Navsari',
      'Bharuch',
      'Ankleshwar',
      'Vapi',
      'Valsad',
      'Ahmedabad',
      'Vadodara',
    ])
  })

  it('translations.js contains both gu and en matching key structures', () => {
    expect(translations.gu).toBeDefined()
    expect(translations.en).toBeDefined()

    expect(Object.keys(translations.gu.nav)).toEqual(Object.keys(translations.en.nav))
    expect(Object.keys(translations.gu.hero)).toEqual(Object.keys(translations.en.hero))
    expect(Object.keys(translations.gu.trust)).toEqual(Object.keys(translations.en.trust))
    expect(Object.keys(translations.gu.calc)).toEqual(Object.keys(translations.en.calc))
    expect(Object.keys(translations.gu.form.fields)).toEqual(Object.keys(translations.en.form.fields))
  })

  it('faq.js contains 10 questions with both gu and en text', () => {
    expect(faqs).toHaveLength(10)
    faqs.forEach((faq) => {
      expect(faq.id).toBeTruthy()
      expect(faq.gu.q).toBeTruthy()
      expect(faq.gu.a).toBeTruthy()
      expect(faq.en.q).toBeTruthy()
      expect(faq.en.a).toBeTruthy()
    })
  })

  it('projects.js has initial valid projects across sectors', () => {
    expect(projects.length).toBeGreaterThanOrEqual(3)
    projects.forEach((p) => {
      expect(p.id).toBeDefined()
      expect(['residential', 'industrial', 'commercial']).toContain(p.sector)
      expect(p.titleGu).toBeTruthy()
      expect(p.titleEn).toBeTruthy()
      expect(p.image).toBeTruthy()
    })
  })
})

