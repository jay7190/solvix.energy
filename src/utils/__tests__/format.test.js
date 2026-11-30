import { describe, it, expect } from 'vitest'
import { formatINR, formatIndian, formatKw, formatYears } from '../format.js'

describe('Formatting Utilities', () => {
  describe('formatINR', () => {
    it('formats Indian rupees with symbol and commas', () => {
      expect(formatINR(123456)).toBe('₹1,23,456')
      expect(formatINR(60000)).toBe('₹60,000')
      expect(formatINR(78000)).toBe('₹78,000')
      expect(formatINR(0)).toBe('₹0')
    })

    it('rounds decimal values to whole rupees', () => {
      expect(formatINR(2450.75)).toBe('₹2,451')
      expect(formatINR(2450.25)).toBe('₹2,450')
    })

    it('handles numeric string inputs', () => {
      expect(formatINR('15000')).toBe('₹15,000')
    })
  })

  describe('formatIndian', () => {
    it('formats plain numbers in Indian numbering system', () => {
      expect(formatIndian(100000)).toBe('1,00,000')
      expect(formatIndian(1234567)).toBe('12,34,567')
    })
  })

  describe('formatKw', () => {
    it('formats integer kW without decimals', () => {
      expect(formatKw(3)).toBe('3 kW')
      expect(formatKw(10)).toBe('10 kW')
    })

    it('formats fractional kW with 1 decimal place', () => {
      expect(formatKw(3.5)).toBe('3.5 kW')
    })
  })

  describe('formatYears', () => {
    it('formats years in Gujarati', () => {
      expect(formatYears(4.6, 'gu')).toBe('4.6 વર્ષ')
    })

    it('formats years in English', () => {
      expect(formatYears(4.6, 'en')).toBe('4.6 years')
    })
  })
})

