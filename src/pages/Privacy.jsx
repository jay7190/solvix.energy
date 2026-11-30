import React from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import SITE from '../data/site.js'

export default function Privacy({ lang = 'gu' }) {
  const isEn = lang === 'en'
  const backUrl = isEn ? '/en/' : '/'

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{isEn ? 'Privacy Policy' : 'પ્રાઇવસી પોલિસી'} | {SITE.name}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="legal-page-wrapper">
        <div className="container legal-container">
          <Link to={backUrl} className="legal-back-link">
            ← {isEn ? 'Back to Home' : 'મુખ્ય પેજ પર પાછા જાઓ'}
          </Link>

          <h1 className="legal-title">{isEn ? 'Privacy Policy' : 'પ્રાઇવસી પોલિસી'}</h1>
          <p className="legal-meta">{isEn ? 'Last Updated: 2024' : 'છેલ્લું અપડેટ: 2024'}</p>

          <div className="legal-content">
            <p>
              {isEn
                ? `${SITE.name} is dedicated to respecting and safeguarding your personal privacy. This Privacy Policy outlines our transparent approach to data collection and usage on https://solvix.energy.`
                : `${SITE.name} તમારા વ્યક્તિગત ડેટાની સુરક્ષા અને ગોપનીયતાનું સંપૂર્ણ સન્માન કરે છે. આ પ્રાઇવસી પોલિસી https://solvix.energy પરથી માહિતી મેળવવાની અમારી પારદર્શક પ્રક્રિયા સમજાવે છે.`}
            </p>

            <h2>{isEn ? 'Information We Collect' : 'અમે કઈ માહિતી મેળવીએ છીએ'}</h2>
            <p>
              {isEn
                ? 'When you voluntarily request a solar quote on our website, we collect your name, mobile number, city/location, customer type (residential, industrial, or commercial), and optional monthly bill amount.'
                : 'જ્યારે તમે અમારી વેબસાઇટ પર સોલાર ક્વોટ માટે ફોર્મ ભરો છો, ત્યારે અમે તમારું પૂરું નામ, 10-આંકડાનો મોબાઇલ નંબર, શહેર, ગ્રાહકનો પ્રકાર અને અંદાજિત માસિક વીજળી બિલ મેળવીએ છીએ.'}
            </p>

            <h2>{isEn ? 'How We Use Your Information' : 'માહિતીનો ઉપયોગ કેવી રીતે થાય છે'}</h2>
            <p>
              {isEn
                ? 'Your contact details are strictly used to evaluate your solar feasibility, prepare a customized quotation, coordinate on-site rooftop surveys, and assist with PM Surya Ghar subsidy paperwork via WhatsApp and phone.'
                : 'તમારી વિગતોનો ઉપયોગ ફક્ત તમને સચોટ સોલાર ક્વોટેશન મોકલવા, છતની વિઝિટ પ્લાન કરવા અને પીએમ સૂર્ય ઘર સબસિડીનું પેપરવર્ક કરવામાં સહાય કરવા માટે જ થાય છે.'}
            </p>

            <h2>{isEn ? 'Zero Data Sharing & Security' : 'કોઈ થર્ડ-પાર્ટી શેરિંગ નહીં'}</h2>
            <p>
              {isEn
                ? 'We never sell, rent, trade, or distribute your phone number or information to external advertising or marketing agencies. All enquiries are handled directly by Solvix Renewable Energy engineers.'
                : 'અમે તમારો મોબાઇલ નંબર કે અન્ય વિગતો ક્યારેય પણ કોઈ ત્રીજી કંપની કે જાહેરાત એજન્સીઓને વેચતા કે આપતા નથી. તમામ માહિતી સંપૂર્ણ ગુપ્ત રાખવામાં આવે છે.'}
            </p>

            <h2>{isEn ? 'Contact Us' : 'અમારો સંપર્ક'}</h2>
            <p>
              {isEn ? 'If you have any questions regarding our privacy practices, contact us at: ' : 'પ્રાઇવસી પોલિસી અંગે કોઈપણ પ્રશ્ન હોય તો અમારો સંપર્ક કરો: '}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              {' '} | {' '}
              <a href={`tel:${SITE.phones[0].number}`}>{SITE.phones[0].display}</a>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
