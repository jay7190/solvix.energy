import React from 'react'
import { Helmet } from 'react-helmet-async'
import SITE from '../data/site.js'
import faqs from '../data/faq.js'

export default function JsonLd({ lang = 'gu' }) {
  const isEn = lang === 'en'

  // 1. LocalBusiness / HomeAndConstructionBusiness Schema
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    alternateName: 'Solvix Energy',
    url: SITE.url,
    logo: `${SITE.url}${SITE.logo}`,
    image: `${SITE.url}/og-image.jpg`,
    description: isEn
      ? 'Solar EPC company offering complete rooftop design, supply, installation, net metering and PM Surya Ghar subsidy processing in Surat and Gujarat.'
      : 'સુરત અને સમગ્ર ગુજરાતમાં સોલાર પેનલ ઇન્સ્ટોલેશન, નેટ મીટરિંગ અને સરકારી સબસિડી સહાય આપતી અગ્રણી સોલાર EPC કંપની.',
    telephone: SITE.phones.map((p) => p.number),
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.pin,
      addressCountry: SITE.address.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 21.1702,
      longitude: 72.85,
    },
    areaServed: SITE.serviceAreas.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    sameAs: Object.values(SITE.social).filter(Boolean),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Solar EPC Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Residential Rooftop Solar Installation',
            description: 'Turnkey residential solar installation with PM Surya Ghar subsidy processing.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Industrial Solar Power Plant',
            description: 'High-capacity solar EPC solutions for factories and industrial plants.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Commercial Solar System',
            description: 'Custom rooftop solar installations for commercial complexes and institutions.',
          },
        },
      ],
    },
  }

  // 2. Organization Schema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}${SITE.logo}`,
    contactPoint: SITE.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.number,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['Gujarati', 'Hindi', 'English'],
    })),
  }

  // 3. WebSite Schema
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: ['gu', 'en'],
  }

  // 4. FAQPage Schema matching visible text
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: isEn ? faq.en.q : faq.gu.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isEn ? faq.en.a : faq.gu.a,
      },
    })),
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </Helmet>
  )
}

