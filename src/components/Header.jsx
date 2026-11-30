import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SITE from '../data/site.js'
import translations from '../data/translations.js'

export default function Header({ lang = 'gu' }) {
  const t = translations[lang].nav
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const isEn = lang === 'en'
  const targetHref = isEn ? '/' : '/en/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    setMenuOpen(false)
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleLangSwitch = () => {
    try {
      localStorage.setItem('solvix_preferred_lang', isEn ? 'gu' : 'en')
    } catch (e) {
      // Ignore storage errors in privacy mode
    }
  }

  const navItems = [
    { id: 'hero', label: t.home },
    { id: 'services', label: t.services },
    { id: 'why-us', label: t.whyUs },
    { id: 'calculator', label: t.calculator },
    { id: 'faq', label: t.faq },
    { id: 'contact', label: t.contact },
  ]

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`} role="banner">
      <div className="container header-container">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="header-logo-link"
          aria-label={`${SITE.name} - ${SITE.tagline[lang]}`}
        >
          <img
            src={SITE.logo}
            alt={SITE.name}
            width="140"
            height="48"
            className="header-logo"
            onError={(e) => {
              // Graceful fallback if custom logo image is not yet uploaded
              e.currentTarget.style.display = 'none'
              const fallback = document.getElementById('logo-fallback-text')
              if (fallback) fallback.style.display = 'inline-block'
            }}
          />
          <span id="logo-fallback-text" className="logo-text-fallback" style={{ display: 'none' }}>
            SOLVIX <span>ENERGY</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="header-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="nav-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side: Lang Switch + CTA + Hamburger */}
        <div className="header-actions">
          {/* Crawlable Language Toggle */}
          <Link
            to={targetHref}
            onClick={handleLangSwitch}
            className="lang-toggle-btn"
            title={t.langSwitchTitle}
            aria-label={t.langSwitchTitle}
          >
            <span className={lang === 'gu' ? 'lang-active' : ''}>GU</span>
            <span className="lang-divider">|</span>
            <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
          </Link>

          {/* Desktop Quote Button */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="btn btn-primary btn-sm header-cta"
          >
            {t.getQuote}
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="hamburger-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`hamburger-bar ${menuOpen ? 'bar-top-open' : ''}`}></span>
            <span className={`hamburger-bar ${menuOpen ? 'bar-mid-open' : ''}`}></span>
            <span className={`hamburger-bar ${menuOpen ? 'bar-bot-open' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-navigation"
        className={`mobile-drawer ${menuOpen ? 'drawer-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-content">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.id} className="mobile-nav-item">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="mobile-nav-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-footer">
            <Link
              to={targetHref}
              onClick={() => {
                handleLangSwitch()
                setMenuOpen(false)
              }}
              className="btn btn-outline"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              🌐 {isEn ? 'ગુજરાતીમાં જુઓ' : 'Switch to English'}
            </Link>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '0.75rem' }}
            >
              {t.getQuote}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

