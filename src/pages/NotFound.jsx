import React from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import translations from '../data/translations.js'
import SITE from '../data/site.js'

export default function NotFound() {
  const location = useLocation()
  const isEn = location.pathname.startsWith('/en')
  const lang = isEn ? 'en' : 'gu'
  const t = translations[lang].notFound

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{t.title} | {SITE.name}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="not-found-page">
        <div className="container not-found-container">
          <span className="not-found-code">{t.heading}</span>
          <h1 className="not-found-title">{t.message}</h1>
          <p className="not-found-desc">
            {lang === 'gu'
              ? 'કદાચ URL ખોટું ટાઇપ થયું છે અથવા પેજ ખસેડી દેવામાં આવ્યું છે.'
              : 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.'}
          </p>
          <div className="not-found-actions">
            <Link to={isEn ? '/en/' : '/'} className="btn btn-primary btn-lg">
              {t.cta}
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
