import React, { useState } from 'react'
import translations from '../data/translations.js'
import faqs from '../data/faq.js'
import useReveal from '../utils/useReveal.js'

export default function Faq({ lang = 'gu' }) {
  const t = translations[lang].faq
  const { ref, visible } = useReveal()
  const [openIds, setOpenIds] = useState(['cost']) // First item open by default for discoverability

  const toggleAccordion = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section id="faq" className="section faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker" aria-hidden="true">
            {lang === 'gu' ? 'તમારા પ્રશ્નોના ઉત્તર' : 'KNOWLEDGE BASE'}
          </div>
          <h2 id="faq-heading" className="section-title">
            {t.heading}
          </h2>
          <p className="section-subtitle">{t.subheading}</p>
        </div>

        <div ref={ref} className={`faq-accordion-container ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          <div className="accordion-list">
            {faqs.map((faq) => {
              const isOpen = openIds.includes(faq.id)
              const question = lang === 'gu' ? faq.gu.q : faq.en.q
              const answer = lang === 'gu' ? faq.gu.a : faq.en.a

              return (
                <div key={faq.id} className={`accordion-card ${isOpen ? 'accordion-card-open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${faq.id}`}
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-content-${faq.id}`}
                      onClick={() => toggleAccordion(faq.id)}
                    >
                      <span className="faq-question-text">{question}</span>
                      <span className="accordion-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-content-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${faq.id}`}
                    className={`accordion-panel ${isOpen ? 'panel-open' : 'panel-closed'}`}
                  >
                    <div className="accordion-panel-inner">
                      <p>{answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

