import React, { useState } from 'react'
import translations from '../data/translations.js'
import SITE from '../data/site.js'
import submitLead from '../utils/submitLead.js'
import { fireAnalyticsEvent } from '../utils/analytics.js'
import useReveal from '../utils/useReveal.js'

export default function QuoteForm({ lang = 'gu' }) {
  const t = translations[lang].form
  const { ref, visible } = useReveal()

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    city: '',
    type: 'residential',
    bill: '',
    message: '',
    honeypot: '', // Anti-spam trap
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validateField = (name, value) => {
    let error = ''
    if (name === 'name') {
      if (!value.trim()) error = t.errors.nameRequired
    }
    if (name === 'mobile') {
      const clean = value.replace(/\D/g, '')
      if (!clean) {
        error = t.errors.mobileRequired
      } else if (!/^[6-9]\d{9}$/.test(clean)) {
        error = t.errors.mobileInvalid
      }
    }
    if (name === 'city') {
      if (!value.trim()) error = t.errors.cityRequired
    }
    if (name === 'type') {
      if (!value) error = t.errors.typeRequired
    }
    return error
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear error on input
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleMobileChange = (e) => {
    // Only accept numbers, max 10 digits
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10)
    setFormData((prev) => ({ ...prev, mobile: cleaned }))
    if (errors.mobile) {
      setErrors((prev) => ({ ...prev, mobile: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // 1. Bot check: If honeypot is filled, abort silently
    if (formData.honeypot) {
      return
    }

    // 2. Validate all fields
    const formErrors = {}
    const nameErr = validateField('name', formData.name)
    if (nameErr) formErrors.name = nameErr

    const mobileErr = validateField('mobile', formData.mobile)
    if (mobileErr) formErrors.mobile = mobileErr

    const cityErr = validateField('city', formData.city)
    if (cityErr) formErrors.city = cityErr

    const typeErr = validateField('type', formData.type)
    if (typeErr) formErrors.type = typeErr

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      // Focus first error field
      const firstKey = Object.keys(formErrors)[0]
      const element = document.getElementById(`quote-${firstKey}-input`)
      if (element) element.focus()
      return
    }

    setIsSubmitting(true)

    try {
      // 3. Central lead submission (opens WhatsApp)
      submitLead(formData, SITE.whatsapp)

      // 4. Analytics dispatch
      fireAnalyticsEvent('generate_lead', {
        event_category: 'Lead',
        event_label: formData.type,
        customer_city: formData.city,
        estimated_bill: formData.bill || 0,
      })

      setIsSuccess(true)
    } catch (err) {
      console.error('Lead submission failure:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setFormData({
      name: '',
      mobile: '',
      city: '',
      type: 'residential',
      bill: '',
      message: '',
      honeypot: '',
    })
    setErrors({})
    setIsSuccess(false)
  }

  return (
    <section id="contact" className="section quote-form-section" aria-labelledby="form-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker" aria-hidden="true">
            {lang === 'gu' ? 'ઝડપી સંપર્ક' : 'GET IN TOUCH'}
          </div>
          <h2 id="form-heading" className="section-title">
            {t.heading}
          </h2>
          <p className="section-subtitle">{t.subheading}</p>
        </div>

        <div ref={ref} className={`form-layout-wrapper ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          {/* Left: Contact Info & Reassurance */}
          <div className="form-info-pane">
            <h3 className="info-pane-title">
              {lang === 'gu' ? 'સીધા સંપર્કની સુવિધા' : 'Direct Solar Consultation'}
            </h3>
            <p className="info-pane-text">
              {lang === 'gu'
                ? 'અમારા સોલાર ટેકનિશિયન તમારી છત અને વપરાશ મુજબ સૌથી શ્રેષ્ઠ પ્લાન સૂચવશે. ફોન અથવા વોટ્સએપ પર સીધો સંપર્ક કરી શકો છો.'
                : 'Connect directly with our solar EPC engineers for rooftop feasibility analysis, subsidy verification, and custom quotation.'}
            </p>

            <div className="contact-methods-list">
              {SITE.phones.map((phone, i) => (
                <a
                  key={phone.number}
                  href={`tel:${phone.number}`}
                  className="contact-card-link"
                  aria-label={`${lang === 'gu' ? 'ફોન કરો' : 'Call'} ${phone.display}`}
                >
                  <span className="contact-card-icon" aria-hidden="true">📞</span>
                  <div>
                    <span className="contact-card-tag">{phone.label || (i === 0 ? 'Primary' : 'Support')}</span>
                    <strong className="contact-card-value">{phone.display}</strong>
                  </div>
                </a>
              ))}

              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                  lang === 'gu'
                    ? 'નમસ્તે Solvix! મારે સોલાર પેનલ ઇન્સ્ટોલેશન અંગે વિગતવાર માહિતી જોઈએ છે.'
                    : 'Hello Solvix! I would like to get a quote and consultation for rooftop solar installation.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link whatsapp-card"
                aria-label="WhatsApp Us"
              >
                <span className="contact-card-icon" aria-hidden="true">💬</span>
                <div>
                  <span className="contact-card-tag">WhatsApp</span>
                  <strong className="contact-card-value">+91 97279 76600</strong>
                </div>
              </a>
            </div>

            <div className="office-address-block">
              <span className="address-pin" aria-hidden="true">📍</span>
              <address className="office-address">{SITE.address.full}</address>
            </div>
          </div>

          {/* Right: Form Card */}
          <div className="form-card-pane">
            {isSuccess ? (
              <div className="form-success-card" role="alert" aria-live="polite">
                <div className="success-icon-badge" aria-hidden="true">✓</div>
                <h3 className="success-title">{t.success}</h3>
                <p className="success-message">{t.successSub}</p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn btn-outline"
                  style={{ marginTop: '1.5rem' }}
                >
                  {lang === 'gu' ? 'નવી પૂછપરછ મોકલો' : 'Submit Another Enquiry'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="quote-form" aria-label="Solar Quote Request Form">
                {/* Honeypot Field (Hidden from normal users and screen readers, attracts bots) */}
                <div className="honeypot-wrapper" aria-hidden="true" style={{ display: 'none' }}>
                  <label htmlFor="website-hp-field">{t.fields.honeypot}</label>
                  <input
                    id="website-hp-field"
                    type="text"
                    name="honeypot"
                    tabIndex="-1"
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-row form-row-2col">
                  {/* Name */}
                  <div className="form-group">
                    <label htmlFor="quote-name-input" className="form-label">
                      {t.fields.name} <span className="required-star">*</span>
                    </label>
                    <input
                      id="quote-name-input"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder={t.placeholders.name}
                      value={formData.name}
                      onChange={handleChange}
                      className={`form-input ${errors.name ? 'input-error' : ''}`}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error-msg' : undefined}
                    />
                    {errors.name && (
                      <p id="name-error-msg" className="field-error-msg" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Mobile */}
                  <div className="form-group">
                    <label htmlFor="quote-mobile-input" className="form-label">
                      {t.fields.mobile} <span className="required-star">*</span>
                    </label>
                    <div className="input-with-prefix">
                      <span className="phone-prefix" aria-hidden="true">+91</span>
                      <input
                        id="quote-mobile-input"
                        type="tel"
                        name="mobile"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        required
                        maxLength="10"
                        placeholder={t.placeholders.mobile}
                        value={formData.mobile}
                        onChange={handleMobileChange}
                        className={`form-input input-phone ${errors.mobile ? 'input-error' : ''}`}
                        aria-invalid={!!errors.mobile}
                        aria-describedby={errors.mobile ? 'mobile-error-msg' : undefined}
                      />
                    </div>
                    {errors.mobile && (
                      <p id="mobile-error-msg" className="field-error-msg" role="alert">
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-row form-row-2col">
                  {/* City */}
                  <div className="form-group">
                    <label htmlFor="quote-city-input" className="form-label">
                      {t.fields.city} <span className="required-star">*</span>
                    </label>
                    <input
                      id="quote-city-input"
                      type="text"
                      name="city"
                      autoComplete="address-level2"
                      required
                      placeholder={t.placeholders.city}
                      value={formData.city}
                      onChange={handleChange}
                      className={`form-input ${errors.city ? 'input-error' : ''}`}
                      aria-invalid={!!errors.city}
                      aria-describedby={errors.city ? 'city-error-msg' : undefined}
                    />
                    {errors.city && (
                      <p id="city-error-msg" className="field-error-msg" role="alert">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* Customer Type */}
                  <div className="form-group">
                    <label htmlFor="customer-type-select" className="form-label">
                      {t.fields.type} <span className="required-star">*</span>
                    </label>
                    <select
                      id="customer-type-select"
                      name="type"
                      required
                      value={formData.type}
                      onChange={handleChange}
                      className={`form-select ${errors.type ? 'input-error' : ''}`}
                      aria-invalid={!!errors.type}
                      aria-describedby={errors.type ? 'type-error-msg' : undefined}
                    >
                      <option value="residential">{t.types.residential}</option>
                      <option value="industrial">{t.types.industrial}</option>
                      <option value="commercial">{t.types.commercial}</option>
                    </select>
                    {errors.type && (
                      <p id="type-error-msg" className="field-error-msg" role="alert">
                        {errors.type}
                      </p>
                    )}
                  </div>
                </div>

                {/* Monthly Bill (Optional) */}
                <div className="form-group">
                  <label htmlFor="quote-bill-input" className="form-label">
                    {t.fields.bill}
                  </label>
                  <div className="input-with-prefix">
                    <span className="currency-prefix" aria-hidden="true">₹</span>
                    <input
                      id="quote-bill-input"
                      type="number"
                      name="bill"
                      inputMode="numeric"
                      min="0"
                      placeholder={t.placeholders.bill}
                      value={formData.bill}
                      onChange={handleChange}
                      className="form-input input-currency"
                    />
                  </div>
                </div>

                {/* Message (Optional) */}
                <div className="form-group">
                  <label htmlFor="quote-message-input" className="form-label">
                    {t.fields.message}
                  </label>
                  <textarea
                    id="quote-message-input"
                    name="message"
                    rows="3"
                    placeholder={t.placeholders.message}
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                  ></textarea>
                </div>

                <div className="form-submit-wrap">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary btn-lg"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <span aria-hidden="true">💬</span>
                    <span>{isSubmitting ? t.submitting : t.submit}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                <p className="form-privacy-note">
                  🔒 {lang === 'gu'
                    ? 'તમારી વિગતો સુરક્ષિત છે. અમે સ્પામ કરતા નથી.'
                    : 'Your information is confidential and used solely for this quotation.'}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

