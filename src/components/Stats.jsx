import React, { useState, useEffect, useRef } from 'react'
import translations from '../data/translations.js'

function useCounter(target, isVisible, duration = 1200) {
  const [val, setVal] = useState(0)
  const isNumber = typeof target === 'number'

  useEffect(() => {
    if (!isVisible || !isNumber) {
      if (!isNumber) setVal(target)
      return
    }

    let startTimestamp = null
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      const easeOutQuad = 1 - (1 - progress) * (1 - progress)
      setVal(Math.floor(easeOutQuad * target))
      if (progress < 1) {
        window.requestAnimationFrame(step)
      } else {
        setVal(target)
      }
    }
    window.requestAnimationFrame(step)
  }, [isVisible, target, duration, isNumber])

  return isNumber ? val : target
}

function StatBox({ icon, value, suffix, label, isVisible }) {
  const count = useCounter(value, isVisible)

  return (
    <div className="stat-card">
      <div className="stat-icon-wrap" aria-hidden="true">
        <span className="stat-icon">{icon}</span>
      </div>
      <div className="stat-value-wrap">
        <span className="stat-number">
          {count}
          {suffix}
        </span>
      </div>
      <p className="stat-label">{label}</p>
    </div>
  )
}

export default function Stats({ lang = 'gu' }) {
  const t = translations[lang].trust
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const stats = [
    {
      icon: '🏆',
      value: 10,
      suffix: '+',
      label: t.projectsLabel,
    },
    {
      icon: '🏢',
      value: 3,
      suffix: '',
      label: t.sectorsLabel,
    },
    {
      icon: '⚙️',
      value: t.epc,
      suffix: '',
      label: t.epcLabel,
    },
    {
      icon: '📑',
      value: t.subsidy,
      suffix: '',
      label: t.subsidyLabel,
    },
  ]

  return (
    <section ref={sectionRef} className="trust-strip" aria-label="Company Achievements">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, idx) => (
            <StatBox
              key={idx}
              icon={s.icon}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

