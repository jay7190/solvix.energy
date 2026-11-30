import React from 'react'
import translations from '../data/translations.js'
import useReveal from '../utils/useReveal.js'

export default function Steps({ lang = 'gu' }) {
  const t = translations[lang].steps
  const { ref, visible } = useReveal()

  return (
    <section id="how-it-works" className="section steps-section" aria-labelledby="steps-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker" aria-hidden="true">
            {lang === 'gu' ? 'કામ કરવાની પદ્ધતિ' : 'SIMPLE 4-STEP PROCESS'}
          </div>
          <h2 id="steps-heading" className="section-title">
            {t.heading}
          </h2>
          <p className="section-subtitle">{t.subheading}</p>
        </div>

        <div ref={ref} className={`steps-timeline ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          <ol className="steps-list">
            {t.items.map((item, index) => (
              <li key={item.step} className="step-item">
                <div className="step-badge" aria-hidden="true">
                  <span className="step-num">{item.step}</span>
                </div>
                <div className="step-content">
                  <h3 className="step-title">{item.title}</h3>
                  <p className="step-desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

