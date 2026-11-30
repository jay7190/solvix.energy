import React from 'react'
import testimonials from '../data/testimonials.js'

export default function Testimonials({ lang = 'gu' }) {
  // CRITICAL REQUIREMENT:
  // Must remain completely hidden unless real verified customer testimonials are added to testimonials.js
  if (!testimonials || testimonials.length === 0) {
    return null
  }

  return (
    <section id="testimonials" className="section testimonials-section" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="testimonials-heading" className="section-title">
            {lang === 'gu' ? 'અમારા ગ્રાહકોના અનુભવો' : 'Customer Testimonials'}
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <article key={item.id} className="testimonial-card">
              <p className="testimonial-text">
                "{lang === 'gu' ? item.textGu : item.textEn}"
              </p>
              <div className="testimonial-author">
                <strong className="author-name">
                  {lang === 'gu' ? item.nameGu : item.nameEn}
                </strong>
                <span className="author-city">
                  {lang === 'gu' ? item.cityGu : item.cityEn}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

