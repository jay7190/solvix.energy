import { describe, it, expect } from 'vitest'
import { calculateSavings, SOLAR_CONSTANTS } from '../calculator.js'

describe('Solar Savings Calculator Engine', () => {
  it('correctly uses the defined constants', () => {
    expect(SOLAR_CONSTANTS.TARIFF_PER_UNIT).toBe(7)
    expect(SOLAR_CONSTANTS.UNITS_PER_KW_MONTHLY).toBe(120)
    expect(SOLAR_CONSTANTS.COST_PER_KW).toBe(60000)
    expect(SOLAR_CONSTANTS.SUBSIDY_PER_KW_TIER1).toBe(30000)
    expect(SOLAR_CONSTANTS.MAX_SUBSIDY_CAP).toBe(78000)
    expect(SOLAR_CONSTANTS.SAVING_FACTOR).toBe(0.9)
  })

  it('calculates 1 kW system for minimum bill of ₹500', () => {
    const res = calculateSavings(500)
    // 500 / 7 = 71.4 units -> ceil(71.4 / 120) = 1 kW (min 1 kW)
    expect(res.kw).toBe(1)
    expect(res.cost).toBe(60000)
    expect(res.subsidy).toBe(30000)
    expect(res.netCost).toBe(30000)
    expect(res.monthlySaving).toBe(Math.round(500 * 0.9)) // 450
    // Payback = 30000 / (450 * 12) = 30000 / 5400 = 5.55... -> 5.6
    expect(res.payback).toBe(5.6)
  })

  it('calculates 2 kW system correctly with ₹60,000 subsidy', () => {
    // 2 kW boundary: units between 121 and 240
    // Bill = 1200 -> 1200 / 7 = 171.4 units -> ceil(171.4 / 120) = 2 kW
    const res = calculateSavings(1200)
    expect(res.kw).toBe(2)
    expect(res.cost).toBe(120000)
    expect(res.subsidy).toBe(60000)
    expect(res.netCost).toBe(60000)
    expect(res.monthlySaving).toBe(1080)
    // Payback = 60000 / (1080 * 12) = 60000 / 12960 = 4.629 -> 4.6
    expect(res.payback).toBe(4.6)
  })

  it('calculates 3 kW system with maximum ₹78,000 subsidy cap', () => {
    // Default bill = 3000
    // units = 3000 / 7 = 428.57 -> ceil(428.57 / 120) = 4 kW -> max subsidy 78000
    const res = calculateSavings(3000)
    expect(res.kw).toBe(4)
    expect(res.cost).toBe(240000)
    expect(res.subsidy).toBe(78000)
    expect(res.netCost).toBe(162000)
    expect(res.monthlySaving).toBe(2700)
    // Annual savings = 2700 * 12 = 32400
    // Payback = 162000 / 32400 = 5.0 years
    expect(res.payback).toBe(5.0)
  })

  it('clamps values below MIN_BILL to 500', () => {
    const res = calculateSavings(100)
    expect(res.bill).toBe(500)
  })

  it('clamps values above MAX_BILL to 30000', () => {
    const res = calculateSavings(50000)
    expect(res.bill).toBe(30000)
  })

  it('handles invalid inputs gracefully by using default bill', () => {
    const res = calculateSavings('invalid')
    expect(res.bill).toBe(SOLAR_CONSTANTS.DEFAULT_BILL)
    expect(res.kw).toBeGreaterThan(0)
  })
})

