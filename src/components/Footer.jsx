import React from 'react'
import { Link } from 'react-router-dom'
import SITE from '../data/site.js'
import translations from '../data/translations.js'

export default function Footer({ lang = 'gu' }) {
  const t = translations[lang].footer
  const isEn = lang === 'en'
  const legalPrefix = isEn ? '/en' : ''

  const quickNav = [
    { id: 'hero', label: translations[lang].nav.home },
    { id: 'services', label: translations[lang].nav.services },
    { id: 'why-us', label: translations[lang].nav.whyUs },
    { id: 'calculator', label: translations[lang].nav.calculator },
    { id: 'faq', label: translations[lang].nav.faq },
    { id: 'contact', label: translations[lang].nav.contact },
  ]

  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    const el = document.getElementById(targetId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-main-grid">
          {/* Column 1: Brand & Tagline */}
          <div className="footer-col footer-brand-col">
            <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="footer-logo-link">
              <img
                src={SITE.logo}
                alt={SITE.name}
                width="150"
                height="50"
                loading="lazy"
                className="footer-logo"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const fallback = document.getElementById('footer-logo-fallback')
                  if (fallback) fallback.style.display = 'inline-block'
                }}
              />
              <span id="footer-logo-fallback" className="logo-text-fallback" style={{ display: 'none' }}>
                SOLVIX <span>ENERGY</span>
              </span>
            </a>
            <p className="footer-tagline-text">{t.tagline}</p>
            <p className="footer-experience-note">
              {lang === 'gu'
                ? 'સુરત અને દક્ષિણ ગુજરાતમાં 10+ સફળ રેસિડેન્શિયલ અને ઇન્ડસ્ટ્રિયલ સોલાર પ્રોજેક્ટ્સ સ્થાપિત કરવાનો બહોળો અનુભવ.'
                : '10+ completed rooftop solar EPC projects across residential, industrial and commercial sectors in Gujarat.'}
            </p>

            {/* Social Media Links */}
            <div className="footer-social-bar" aria-label={t.followUs}>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Facebook"
              >
                <span>f</span>
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <span>📸</span>
              </a>
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="YouTube"
              >
                <span>▶</span>
              </a>
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <span>in</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h3 className="footer-col-title">{t.quickLinks}</h3>
            <ul className="footer-links-list">
              {quickNav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={(e) => handleNavClick(e, item.id)} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: NAP Contact Details (Exact Match with JSON-LD) */}
          <div className="footer-col">
            <h3 className="footer-col-title">{t.contact}</h3>
            <div className="footer-contact-details">
              {/* Phones with click-to-call */}
              {SITE.phones.map((phone) => (
                <a key={phone.number} href={`tel:${phone.number}`} className="footer-contact-item">
                  <span className="contact-item-icon" aria-hidden="true">📞</span>
                  <span>{phone.display}</span>
                </a>
              ))}

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-item"
              >
                <span className="contact-item-icon" aria-hidden="true">💬</span>
                <span>WhatsApp: +91 97279 76600</span>
              </a>

              {/* Email */}
              <a href={`mailto:${SITE.email}`} className="footer-contact-item">
                <span className="contact-item-icon" aria-hidden="true">✉️</span>
                <span>{SITE.email}</span>
              </a>

              {/* Address (NAP) */}
              <div className="footer-contact-item address-item">
                <span className="contact-item-icon" aria-hidden="true">📍</span>
                <address className="nap-address">{SITE.address.full}</address>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">{t.copyright}</p>
          <div className="legal-links">
            <Link to={`${legalPrefix}/privacy/`} className="legal-link">
              {t.privacy}
            </Link>
            <span className="legal-sep" aria-hidden="true">•</span>
            <Link to={`${legalPrefix}/terms/`} className="legal-link">
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

