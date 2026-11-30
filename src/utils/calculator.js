/**
 * calculator.js — Solar savings calculation engine for homes.
 *
 * ALL CONSTANTS ARE DEFINED AT THE TOP SO THEY ARE EASY TO EDIT:
 */
export const SOLAR_CONSTANTS = {
  // Approximate average tariff per unit (INR / kWh)
  TARIFF_PER_UNIT: 7,

  // Average monthly generation per 1 kW system in Gujarat (kWh / kW / month)
  UNITS_PER_KW_MONTHLY: 120,

  // Approximate turnkey cost per kW in INR
  COST_PER_KW: 60000,

  // PM Surya Ghar subsidy rates
  SUBSIDY_PER_KW_TIER1: 30000, // For 1 kW and 2 kW (₹30,000 per kW)
  MAX_SUBSIDY_CAP: 78000,      // Maximum subsidy for 3 kW and above

  // Monthly electricity savings factor (assumes ~90% bill reduction)
  SAVING_FACTOR: 0.9,

  // Default, min and max bounds for monthly bill in INR
  DEFAULT_BILL: 3000,
  MIN_BILL: 500,
  MAX_BILL: 30000,
}

/**
 * Calculates solar system capacity, cost, subsidy, savings, and payback period.
 *
 * @param {number} bill - Monthly electricity bill in INR
 * @param {Object} [customConstants] - Optional constants override for testing or tariff adjustments
 * @returns {Object} Calculated metrics
 */
export function calculateSavings(bill, customConstants = {}) {
  const c = { ...SOLAR_CONSTANTS, ...customConstants }

  const validBill = Math.max(c.MIN_BILL, Math.min(c.MAX_BILL, Number(bill) || c.DEFAULT_BILL))

  // units per month = bill / 7
  const unitsPerMonth = validBill / c.TARIFF_PER_UNIT

  // system size in kW = max(1, ceil(units / 120))
  const kw = Math.max(1, Math.ceil(unitsPerMonth / c.UNITS_PER_KW_MONTHLY))

  // approximate cost = kW x 60,000
  const cost = kw * c.COST_PER_KW

  // PM Surya Ghar subsidy = 30,000 per kW for first 2 kW, 78,000 total for 3 kW or more
  let subsidy = 0
  if (kw === 1) {
    subsidy = c.SUBSIDY_PER_KW_TIER1
  } else if (kw === 2) {
    subsidy = c.SUBSIDY_PER_KW_TIER1 * 2
  } else {
    subsidy = c.MAX_SUBSIDY_CAP
  }

  // Net cost after government subsidy
  const netCost = Math.max(0, cost - subsidy)

  // monthly saving = bill x 0.9
  const monthlySaving = Math.round(validBill * c.SAVING_FACTOR)

  // payback in years = (cost - subsidy) / (monthly saving x 12)
  const annualSaving = monthlySaving * 12
  const payback = annualSaving > 0 ? parseFloat((netCost / annualSaving).toFixed(1)) : 0

  return {
    bill: validBill,
    unitsPerMonth: Math.round(unitsPerMonth),
    kw,
    cost,
    subsidy,
    netCost,
    monthlySaving,
    annualSaving,
    payback,
  }
}

