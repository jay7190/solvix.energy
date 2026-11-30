import React from 'react'
import translations from '../data/translations.js'

export default function Hero({ lang = 'gu' }) {
  const t = translations[lang].hero

  const handleScrollTo = (e, targetId) => {
    e.preventDefault()
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // 12 rays for the hero sun animation
  const rays = Array.from({ length: 12 }, (_, i) => ({
    deg: i * 30,
    width: i % 2 === 0 ? 56 : 40,
  }))

  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-title">
      <div className="container hero-container">
        {/* Left: Copy & Actions */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" aria-hidden="true"></span>
            <span>{t.badge}</span>
          </div>

          <h1 id="hero-title" className="hero-title">
            {lang === 'gu' ? (
              <>
                સુરત અને ગુજરાતમાં ઘર અને ઉદ્યોગ માટે{' '}
                <span className="highlight-text">શ્રેષ્ઠ સોલાર સોલ્યૂશન્સ</span>
              </>
            ) : (
              <>
                Solar Panel Installation for{' '}
                <span className="highlight-text">Homes, Industries & Businesses</span> in Surat & Gujarat
              </>
            )}
          </h1>

          <p className="hero-description">{t.sub}</p>

          <div className="hero-buttons">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="btn btn-primary btn-lg"
            >
              <span>{t.cta1}</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#calculator"
              onClick={(e) => handleScrollTo(e, 'calculator')}
              className="btn btn-secondary btn-lg"
            >
              <span aria-hidden="true">⚡</span>
              <span>{t.cta2}</span>
            </a>
          </div>

          {/* Quick Trust Highlights */}
          <div className="hero-highlights">
            <div className="highlight-item">
              <span className="highlight-icon" aria-hidden="true">✓</span>
              <span>{lang === 'gu' ? '₹78,000 સુધી સરકારી સબસિડી' : 'Up to ₹78,000 Subsidy'}</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon" aria-hidden="true">✓</span>
              <span>{lang === 'gu' ? 'DGVCL નેટ મીટરિંગ સહાય' : 'DISCOM Net Metering'}</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon" aria-hidden="true">✓</span>
              <span>{lang === 'gu' ? 'ઝીરો પેપરવર્ક તણાવ' : 'Zero Paperwork Hassle'}</span>
            </div>
          </div>
        </div>

        {/* Right: The Single Memorable Animated Visual (Rotating Sun + Rays + Floating Solar Panels) */}
        <div className="hero-visual-wrapper" aria-hidden="true">
          <div className="solar-system-stage">
            {/* Ambient solar halo glow */}
            <div className="solar-halo"></div>

            {/* Rotating Sun with Rays */}
            <div className="sun-rig">
              <div className="sun-core"></div>
              <div className="sun-rays-group">
                {rays.map((ray, idx) => (
                  <div
                    key={idx}
                    className="sun-ray"
                    style={{
                      transform: `rotate(${ray.deg}deg) translateX(76px)`,
                      width: `${ray.width}px`,
                    }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Floating Solar Panels with High-Tech Photovoltaic Grid */}
            <div className="floating-panel panel-left">
              <div className="panel-grid-lines">
                <div className="busbar horizontal"></div>
                <div className="busbar horizontal"></div>
                <div className="busbar vertical"></div>
                <div className="busbar vertical"></div>
              </div>
              <div className="panel-reflection"></div>
            </div>

            <div className="floating-panel panel-right">
              <div className="panel-grid-lines">
                <div className="busbar horizontal"></div>
                <div className="busbar horizontal"></div>
                <div className="busbar vertical"></div>
                <div className="busbar vertical"></div>
              </div>
              <div className="panel-reflection"></div>
            </div>

            <div className="floating-panel panel-center">
              <div className="panel-grid-lines">
                <div className="busbar horizontal"></div>
                <div className="busbar horizontal"></div>
                <div className="busbar horizontal"></div>
                <div className="busbar vertical"></div>
                <div className="busbar vertical"></div>
              </div>
              <div className="panel-reflection"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

