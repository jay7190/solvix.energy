import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import JsonLd from '../components/JsonLd.jsx'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Stats from '../components/Stats.jsx'
import Services from '../components/Services.jsx'
import WhyUs from '../components/WhyUs.jsx'
import Steps from '../components/Steps.jsx'
import SubsidyInfo from '../components/SubsidyInfo.jsx'
import Calculator from '../components/Calculator.jsx'
import Projects from '../components/Projects.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Faq from '../components/Faq.jsx'
import ServiceAreas from '../components/ServiceAreas.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import Footer from '../components/Footer.jsx'
import FloatingButtons from '../components/FloatingButtons.jsx'

export default function Home({ lang = 'gu' }) {
  const location = useLocation()

  // Update html lang attribute
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Handle direct hash navigation e.g. /#calculator
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '')
      const el = document.getElementById(targetId)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' })
        }, 150)
      }
    }
  }, [location.hash])

  return (
    <div className={`page-wrapper lang-${lang}`}>
      {/* 1. SEO & Structured Data */}
      <Seo lang={lang} />
      <JsonLd lang={lang} />

      {/* 2. Sticky Header with Nav & Lang Toggle */}
      <Header lang={lang} />

      {/* 3. Main Content Sections */}
      <main id="main-content">
        <Hero lang={lang} />
        <Stats lang={lang} />
        <Services lang={lang} />
        <WhyUs lang={lang} />
        <Steps lang={lang} />
        <SubsidyInfo lang={lang} />
        <Calculator lang={lang} />
        <Projects lang={lang} />
        <Testimonials lang={lang} />
        <Faq lang={lang} />
        <ServiceAreas lang={lang} />
        <QuoteForm lang={lang} />
      </main>

      {/* 4. Footer & Floating Action Buttons */}
      <Footer lang={lang} />
      <FloatingButtons lang={lang} />
    </div>
  )
}
