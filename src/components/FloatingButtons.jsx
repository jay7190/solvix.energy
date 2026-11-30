import React from 'react'
import SITE from '../data/site.js'
import translations from '../data/translations.js'

export default function FloatingButtons({ lang = 'gu' }) {
  const t = translations[lang].floating
  const primaryPhone = SITE.phones[0]

  const whatsappMessage = encodeURIComponent(
    lang === 'gu'
      ? 'નમસ્તે Solvix! મારે સોલાર પેનલ ઇન્સ્ટોલેશન અને PM સૂર્ય ઘર સબસિડી અંગે માહિતી જોઈએ છે.'
      : 'Hello Solvix! I would like information regarding rooftop solar installation and PM Surya Ghar subsidy.'
  )

  return (
    <aside className="floating-actions-bar" aria-label="Quick Communication">
      {/* Floating Call Button */}
      <a
        href={`tel:${primaryPhone.number}`}
        className="floating-btn call-fab"
        aria-label={`${t.call}: ${primaryPhone.display}`}
        title={`${t.call}: ${primaryPhone.display}`}
      >
        <span className="fab-icon" aria-hidden="true">📞</span>
        <span className="fab-label">{t.call}</span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${SITE.whatsapp}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn whatsapp-fab"
        aria-label={t.whatsapp}
        title={t.whatsapp}
      >
        <span className="fab-icon" aria-hidden="true">💬</span>
        <span className="fab-label">WhatsApp</span>
      </a>
    </aside>
  )
}

