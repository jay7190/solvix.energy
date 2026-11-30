/**
 * format.js — Indian currency and numeric formatting utilities.
 */

/**
 * Format a number as Indian Rupees (e.g. 123456 -> ₹1,23,456)
 * @param {number|string} amount
 * @returns {string}
 */
export function formatINR(amount) {
  const num = Math.round(Number(amount) || 0)
  return '₹' + num.toLocaleString('en-IN')
}

/**
 * Format a number with Indian thousand/lakh separators (e.g. 123456 -> 1,23,456)
 * @param {number|string} num
 * @returns {string}
 */
export function formatIndian(num) {
  return (Number(num) || 0).toLocaleString('en-IN')
}

/**
 * Format kW capacity nicely
 * @param {number|string} kw
 * @returns {string}
 */
export function formatKw(kw) {
  const val = Number(kw) || 0
  return `${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)} kW`
}

/**
 * Format payback timeline
 * @param {number|string} years
 * @param {string} lang
 * @returns {string}
 */
export function formatYears(years, lang = 'gu') {
  const y = parseFloat(years) || 0
  return lang === 'gu' ? `${y.toFixed(1)} વર્ષ` : `${y.toFixed(1)} years`
}

