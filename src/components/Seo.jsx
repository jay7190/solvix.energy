import React from 'react'
import { Helmet } from 'react-helmet-async'
import SITE from '../data/site.js'

export default function Seo({ lang = 'gu' }) {
  const isEn = lang === 'en'
  const seo = SITE.seo[lang] || SITE.seo.gu
  const canonicalUrl = isEn ? `${SITE.url}/en/` : `${SITE.url}/`
  const alternateUrl = isEn ? `${SITE.url}/` : `${SITE.url}/en/`
  const ogLocale = isEn ? 'en_IN' : 'gu_IN'

  return (
    <Helmet>
      <html lang={lang} />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#1a6b35" />
      <meta name="robots" content="index, follow" />

      {/* Canonical and Hreflang Tags */}
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="gu" href={`${SITE.url}/`} />
      <link rel="alternate" hrefLang="en" href={`${SITE.url}/en/`} />
      <link rel="alternate" hrefLang="x-default" href={`${SITE.url}/`} />

      {/* Open Graph Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={`${SITE.url}/og-image.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={ogLocale} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={`${SITE.url}/og-image.jpg`} />
    </Helmet>
  )
}

