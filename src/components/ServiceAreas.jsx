import React from 'react'
import SITE from '../data/site.js'
import translations from '../data/translations.js'
import useReveal from '../utils/useReveal.js'

export default function ServiceAreas({ lang = 'gu' }) {
  const t = translations[lang].areas
  const { ref, visible } = useReveal()

  return (
    <section id="service-areas" className="section service-areas-section" aria-labelledby="areas-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker" aria-hidden="true">
            {lang === 'gu' ? 'સ્થાનિક સેવા ઉપલબ્ધતા' : 'LOCAL COVERAGE'}
          </div>
          <h2 id="areas-heading" className="section-title">
            {t.heading}
          </h2>
          <p className="section-subtitle">{t.subheading}</p>
        </div>

        <div ref={ref} className={`service-areas-pill-grid ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          {SITE.serviceAreas.map((city) => (
            <div key={city} className="city-pill">
              <span className="location-pin" aria-hidden="true">📍</span>
              <span className="city-name">{city}</span>
            </div>
          ))}
        </div>

        <p className="areas-footer-note">
          {lang === 'gu'
            ? '🚀 સુરત, હઝીરા અને દક્ષિણ ગુજરાતના કોઈપણ વિસ્તારમાં 24 કલાકમાં ફ્રી સાઇટ વિઝિટ ઉપલબ્ધ છે.'
            : '🚀 Free on-site rooftop inspection available within 24 hours across Surat, Hazira and South Gujarat industrial belts.'}
        </p>
      </div>
    </section>
  )
}

