import React, { useState, useEffect, useRef } from 'react'
import translations from '../data/translations.js'
import { calculateSavings, SOLAR_CONSTANTS } from '../utils/calculator.js'
import { formatINR, formatKw, formatYears } from '../utils/format.js'
import useReveal from '../utils/useReveal.js'

function AnimatedNumber({ value, formatter, duration = 400 }) {
  const [displayValue, setDisplayValue] = useState(value)
  const previousRef = useRef(value)

  useEffect(() => {
    const startVal = previousRef.current
    const endVal = value
    const startTime = performance.now()

    const updateFrame = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      const current = startVal + (endVal - startVal) * ease

      setDisplayValue(current)

      if (progress < 1) {
        requestAnimationFrame(updateFrame)
      } else {
        setDisplayValue(endVal)
        previousRef.current = endVal
      }
    }

    requestAnimationFrame(updateFrame)
  }, [value, duration])

  return <span>{formatter(displayValue)}</span>
}

export default function Calculator({ lang = 'gu' }) {
  const t = translations[lang].calc
  const { ref, visible } = useReveal()
  const [bill, setBill] = useState(SOLAR_CONSTANTS.DEFAULT_BILL)

  const results = calculateSavings(bill)

  const handleSliderChange = (e) => {
    setBill(Number(e.target.value))
  }

  const handleNumberChange = (e) => {
    const val = e.target.value === '' ? '' : Number(e.target.value)
    if (val === '') {
      setBill(val)
    } else {
      setBill(val)
    }
  }

  const handleBlur = () => {
    if (bill === '' || isNaN(bill) || bill < SOLAR_CONSTANTS.MIN_BILL) {
      setBill(SOLAR_CONSTANTS.MIN_BILL)
    } else if (bill > SOLAR_CONSTANTS.MAX_BILL) {
      setBill(SOLAR_CONSTANTS.MAX_BILL)
    }
  }

  const handleGetExactQuote = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }

    setTimeout(() => {
      const billInput = document.getElementById('quote-bill-input')
      if (billInput) {
        billInput.value = bill || SOLAR_CONSTANTS.DEFAULT_BILL
        billInput.dispatchEvent(new Event('input', { bubbles: true }))
      }
    }, 450)
  }

  return (
    <section id="calculator" className="section calculator-section" aria-labelledby="calc-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker" aria-hidden="true">
            {lang === 'gu' ? 'બચતનો અંદાજ' : 'SAVINGS ESTIMATOR'}
          </div>
          <h2 id="calc-heading" className="section-title">
            {t.heading}
          </h2>
          <p className="section-subtitle">{t.subheading}</p>
        </div>

        <div ref={ref} className={`calculator-card ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          {/* Bill Input Controls */}
          <div className="calc-input-block">
            <div className="calc-input-labels">
              <label htmlFor="bill-number-field" className="calc-input-title">
                {t.billLabel}
              </label>
              <div className="calc-number-box">
                <span className="currency-symbol">₹</span>
                <input
                  id="bill-number-field"
                  type="number"
                  inputMode="numeric"
                  value={bill}
                  onChange={handleNumberChange}
                  onBlur={handleBlur}
                  min={SOLAR_CONSTANTS.MIN_BILL}
                  max={SOLAR_CONSTANTS.MAX_BILL}
                  step="100"
                  className="calc-number-input"
                  aria-label={`${t.billLabel} Input`}
                />
              </div>
            </div>

            <div className="calc-slider-wrapper">
              <input
                id="bill-range-slider"
                type="range"
                min={SOLAR_CONSTANTS.MIN_BILL}
                max={SOLAR_CONSTANTS.MAX_BILL}
                step="250"
                value={bill || SOLAR_CONSTANTS.DEFAULT_BILL}
                onChange={handleSliderChange}
                className="calc-range-slider"
                aria-label={`${t.billLabel} Slider`}
              />
              <div className="slider-limits">
                <span>₹{SOLAR_CONSTANTS.MIN_BILL}</span>
                <span>₹15,000</span>
                <span>₹{SOLAR_CONSTANTS.MAX_BILL.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="calc-results-grid">
            {/* System Size */}
            <div className="result-metric-card">
              <span className="metric-icon" aria-hidden="true">⚡</span>
              <div className="metric-data">
                <span className="metric-value">
                  <AnimatedNumber value={results.kw} formatter={(v) => formatKw(v)} />
                </span>
                <span className="metric-label">{t.results.systemSize}</span>
              </div>
            </div>

            {/* Approximate Cost */}
            <div className="result-metric-card">
              <span className="metric-icon" aria-hidden="true">🏷️</span>
              <div className="metric-data">
                <span className="metric-value">
                  <AnimatedNumber value={results.cost} formatter={(v) => formatINR(v)} />
                </span>
                <span className="metric-label">{t.results.cost}</span>
              </div>
            </div>

            {/* Government Subsidy */}
            <div className="result-metric-card subsidy-metric">
              <span className="metric-icon" aria-hidden="true">🎁</span>
              <div className="metric-data">
                <span className="metric-value text-accent">
                  <AnimatedNumber value={results.subsidy} formatter={(v) => formatINR(v)} />
                </span>
                <span className="metric-label">{t.results.subsidy}</span>
              </div>
            </div>

            {/* Monthly Savings (Highlighted) */}
            <div className="result-metric-card savings-metric-card">
              <span className="metric-icon" aria-hidden="true">💰</span>
              <div className="metric-data">
                <span className="metric-value text-primary-light">
                  <AnimatedNumber value={results.monthlySaving} formatter={(v) => formatINR(v)} />
                  <span className="metric-unit">{t.results.unit.perMonth}</span>
                </span>
                <span className="metric-label">{t.results.monthlySaving}</span>
              </div>
            </div>

            {/* Payback Period */}
            <div className="result-metric-card payback-metric-card">
              <span className="metric-icon" aria-hidden="true">⏱️</span>
              <div className="metric-data">
                <span className="metric-value">
                  <AnimatedNumber value={results.payback} formatter={(v) => formatYears(v, lang)} />
                </span>
                <span className="metric-label">{t.results.payback}</span>
              </div>
            </div>
          </div>

          {/* Disclaimer & Action */}
          <div className="calc-action-bar">
            <p className="calc-disclaimer-text">{t.disclaimer}</p>
            <button
              type="button"
              onClick={handleGetExactQuote}
              className="btn btn-primary btn-lg"
              aria-label={t.ctaLabel}
            >
              <span>{t.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

