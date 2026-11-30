import React, { useState } from 'react'
import translations from '../data/translations.js'
import projects from '../data/projects.js'
import useReveal from '../utils/useReveal.js'

export default function Projects({ lang = 'gu' }) {
  const t = translations[lang].projects
  const { ref, visible } = useReveal()
  const [activeFilter, setActiveFilter] = useState('all')

  const filterButtons = [
    { key: 'all', label: t.all },
    { key: 'residential', label: t.residential },
    { key: 'industrial', label: t.industrial },
    { key: 'commercial', label: t.commercial },
  ]

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.sector === activeFilter)

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker" aria-hidden="true">
            {lang === 'gu' ? 'વાસ્તવિક કામગીરી' : 'PROVEN TRACK RECORD'}
          </div>
          <h2 id="projects-heading" className="section-title">
            {t.heading}
          </h2>
          <p className="section-subtitle">{t.subheading}</p>
        </div>

        {/* Sector Filter Buttons */}
        <div className="projects-filter-bar" role="group" aria-label="Project sector filters">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setActiveFilter(btn.key)}
              className={`filter-pill ${activeFilter === btn.key ? 'filter-pill-active' : ''}`}
              aria-pressed={activeFilter === btn.key}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div ref={ref} className={`projects-grid ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
          {filteredProjects.map((item) => (
            <article key={item.id} className="project-card">
              <div className="project-image-box">
                <img
                  src={item.image}
                  alt={lang === 'gu' ? item.altGu : item.altEn}
                  width="400"
                  height="260"
                  loading="lazy"
                  decoding="async"
                  className="project-img"
                />
                <span className={`project-tag tag-${item.sector}`}>
                  {item.sector === 'residential'
                    ? t.residential
                    : item.sector === 'industrial'
                    ? t.industrial
                    : t.commercial}
                </span>
              </div>
              <div className="project-body">
                <h3 className="project-title">
                  {lang === 'gu' ? item.titleGu : item.titleEn}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

