import React from 'react'
import translations from '../data/translations.js'
import { formatINR } from '../utils/format.js'
import useReveal from '../utils/useReveal.js'

export default function SubsidyInfo({ lang = 'gu' }) {
  const t = translations[lang].subsidy
  const { ref, visible } = useReveal()

  const subsidySlabs = [
    {
      capacity: '1 kW',
      subsidy: 30000,
      benefitGu: 'નાના ઘર માટે આદર્શ (120 યુનિટ/મહિને)',
      benefitEn: 'Ideal for small homes (~120 units/mo)',
    },
    {
      capacity: '2 kW',
      subsidy: 60000,
      benefitGu: '2-3 BHK ઘર માટે શ્રેષ્ઠ (240 યુનિટ/મહિને)',
      benefitEn: 'Standard 2-3 BHK home (~240 units/mo)',
    },
    {
      capacity: '3 kW અને વધુ',
      capacityEn: '3 kW and above',
      subsidy: 78000,
      benefitGu: 'મહત્તમ સરકારી સબસિડી (360+ યુનિટ/મહિને)',
      benefitEn: 'Maximum central government subsidy cap',
    },
  ]

  return (
    <section id="subsidy" className="section subsidy-section" aria-labelledby="subsidy-heading">
      <div className="container">
        <div ref={ref} className={`subsidy-grid ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          {/* Left: Explanation */}
          <div className="subsidy-info-col">
            <div className="section-kicker" aria-hidden="true">
              {lang === 'gu' ? 'સરકારી સબસિડી માર્ગદર્શન' : 'CENTRAL GOVERNMENT SCHEME'}
            </div>
            <h2 id="subsidy-heading" className="subsidy-title">
              {t.heading}
            </h2>
            <p className="subsidy-subtitle">{t.subheading}</p>

            <ul className="subsidy-points-list">
              {t.body.map((paragraph, index) => (
                <li key={index} className="subsidy-point-item">
                  <span className="point-icon" aria-hidden="true">✓</span>
                  <span>{paragraph}</span>
                </li>
              ))}
            </ul>

            <div className="subsidy-disclaimer-card" role="note">
              <span className="disclaimer-badge">ℹ️ {lang === 'gu' ? 'મહત્વપૂર્ણ નોંધ' : 'Important Note'}</span>
              <p>{t.disclaimer}</p>
            </div>
          </div>

          {/* Right: Slabs Table Card */}
          <div className="subsidy-card-col">
            <div className="subsidy-table-card">
              <div className="card-top">
                <span className="sun-badge" aria-hidden="true">☀️</span>
                <h3 className="card-heading">{t.tableHeading}</h3>
              </div>

              <div className="table-responsive">
                <table className="subsidy-table">
                  <thead>
                    <tr>
                      <th scope="col">{lang === 'gu' ? 'સિસ્ટમ ક્ષમતા' : 'Capacity'}</th>
                      <th scope="col">{lang === 'gu' ? 'સરકારી સબસિડી' : 'Subsidy Amount'}</th>
                      <th scope="col">{lang === 'gu' ? 'વિશેષતા' : 'Suitability'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subsidySlabs.map((slab, i) => (
                      <tr key={i}>
                        <td className="capacity-cell">
                          <strong>{lang === 'gu' ? slab.capacity : (slab.capacityEn || slab.capacity)}</strong>
                        </td>
                        <td className="subsidy-amount-cell">
                          <span className="amount-highlight">{formatINR(slab.subsidy)}</span>
                        </td>
                        <td className="benefit-cell">
                          {lang === 'gu' ? slab.benefitGu : slab.benefitEn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="subsidy-card-footer">
                <p className="footer-callout">
                  {lang === 'gu'
                    ? '✨ Solvix ટીમ તમારા તમામ દસ્તાવેજો ચકાસીને પોર્ટલ પર અપલોડ કરી આપશે.'
                    : '✨ The Solvix team handles end-to-end portal verification and document submission.'}
                </p>
                <a href="#contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  {lang === 'gu' ? 'સબસિડી સાથે ક્વોટ મેળવો' : 'Apply with Subsidy Support'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

