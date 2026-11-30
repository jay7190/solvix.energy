import React from 'react'
import translations from '../data/translations.js'
import { IMAGES } from '../data/images.js'
import useReveal from '../utils/useReveal.js'

export default function Services({ lang = 'gu' }) {
  const t = translations[lang].services
  const { ref, visible } = useReveal()

  const handleSelectService = (customerType) => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }

    // Pre-select the customer type in the quote form
    setTimeout(() => {
      const selectElement = document.getElementById('customer-type-select')
      if (selectElement) {
        selectElement.value = customerType
        selectElement.dispatchEvent(new Event('change', { bubbles: true }))
      }
    }, 450)
  }

  const services = [
    {
      type: 'residential',
      image: IMAGES.services.residential,
      altEn: 'Residential rooftop solar panels on a house in Gujarat',
      altGu: 'ગુજરાતમાં ઘરની છત પર લગાવેલ રેસિડેન્શિયલ સોલાર પેનલ્સ',
      data: t.residential,
      badge: lang === 'gu' ? '₹78,000 સબસિડી' : 'Up to ₹78k Subsidy',
    },
    {
      type: 'industrial',
      image: IMAGES.services.industrial,
      altEn: 'Industrial rooftop solar power plant on a manufacturing factory',
      altGu: 'ફેક્ટરીની છત પર મોટો ઔદ્યોગિક સોલાર પાવર પ્લાન્ટ',
      data: t.industrial,
      badge: lang === 'gu' ? '80% સુધી બિલ ઘટાડો' : 'High ROI & Depreciation',
    },
    {
      type: 'commercial',
      image: IMAGES.services.commercial,
      altEn: 'Commercial rooftop solar installation on an office building',
      altGu: 'કોમર્શિયલ બિલ્ડિંગ અને હોસ્પિટલ માટે સોલાર સોલ્યુશન',
      data: t.commercial,
      badge: lang === 'gu' ? 'ઝડપી પેબેક' : 'Fast Commercial Payback',
    },
  ]

  return (
    <section id="services" className="section services-section" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker" aria-hidden="true">
            {lang === 'gu' ? 'વિશ્વસનીય સોલાર સેવાઓ' : 'OUR EXPERTISE'}
          </div>
          <h2 id="services-heading" className="section-title">
            {t.heading}
          </h2>
          <p className="section-subtitle">{t.subheading}</p>
        </div>

        <div ref={ref} className={`services-grid ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          {services.map((item) => (
            <article key={item.type} className="service-card">
              <div className="service-image-container">
                <img
                  src={item.image}
                  alt={lang === 'gu' ? item.altGu : item.altEn}
                  width="380"
                  height="220"
                  loading="lazy"
                  decoding="async"
                  className="service-img"
                />
                <span className="service-badge">{item.badge}</span>
              </div>

              <div className="service-body">
                <h3 className="service-title">{item.data.title}</h3>
                <p className="service-description">{item.data.description}</p>
                <div className="service-footer">
                  <button
                    type="button"
                    onClick={() => handleSelectService(item.type)}
                    className="btn btn-outline btn-service"
                    aria-label={`${item.data.quote} - ${item.data.title}`}
                  >
                    <span>{item.data.quote}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

