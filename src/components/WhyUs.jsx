import React from 'react'
import translations from '../data/translations.js'
import useReveal from '../utils/useReveal.js'

export default function WhyUs({ lang = 'gu' }) {
  const t = translations[lang].whyUs
  const { ref, visible } = useReveal()

  const icons = ['💡', '🤝', '📋', '⚡']

  return (
    <section id="why-us" className="section why-us-section" aria-labelledby="why-us-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker" aria-hidden="true">
            {lang === 'gu' ? 'શા માટે Solvix' : 'WHY CHOOSE SOLVIX'}
          </div>
          <h2 id="why-us-heading" className="section-title">
            {t.heading}
          </h2>
          <p className="section-subtitle">{t.subheading}</p>
        </div>

        <div ref={ref} className={`why-grid ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          {t.points.map((point, index) => (
            <div key={index} className="why-card">
              <div className="why-icon-bubble" aria-hidden="true">
                <span>{icons[index % icons.length]}</span>
              </div>
              <h3 className="why-card-title">{point.title}</h3>
              <p className="why-card-desc">{point.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

