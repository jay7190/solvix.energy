/**
 * ============================================================
 * SOLVIX RENEWABLE ENERGY — CENTRAL SITE CONFIGURATION
 * ============================================================
 * Edit this file to update all business details across the site.
 * Every TODO comment marks something you MUST fill in.
 */

export const SITE = {
  // ── Business identity ──────────────────────────────────────
  name: 'Solvix Renewable Energy',
  tagline: {
    en: "Harnessing Nature's Power",
    gu: 'કુદરતની શક્તિનો ઉપયોગ',
  },
  url: 'https://solvix.energy',
  logo: '/logo.jpg',

  // ── Contact ────────────────────────────────────────────────
  phones: [
    { number: '+919727976600', display: '+91 97279 76600', label: 'Primary' },
    { number: '+917359757790', display: '+91 73597 57790', label: 'Secondary' },
  ],
  whatsapp: '919727976600',
  // TODO: Add your business email address
  email: 'info@solvix.energy',

  // ── Address (NAP — must match JSON-LD and footer exactly) ──
  address: {
    street: 'A-38, MTC, Hazira Road',
    city: 'Surat',
    state: 'Gujarat',
    pin: '394150',
    country: 'India',
    countryCode: 'IN',
    full: 'A-38, MTC, Hazira Road, Surat - 394150, Gujarat, India',
  },

  // ── Service areas (used in ServiceAreas section + JSON-LD) ─
  serviceAreas: [
    'Surat',
    'Hazira',
    'Navsari',
    'Bharuch',
    'Ankleshwar',
    'Vapi',
    'Valsad',
    'Ahmedabad',
    'Vadodara',
  ],

  // ── Social & online presence ────────────────────────────────
  // TODO: Replace these placeholder URLs with your real social links
  social: {
    facebook: 'https://facebook.com/solvixenergy',
    instagram: 'https://instagram.com/solvixenergy',
    youtube: 'https://youtube.com/@solvixenergy',
    linkedin: 'https://linkedin.com/company/solvixenergy',
    // TODO: Add your Google Business Profile URL
    googleBusiness: 'https://g.page/solvixenergy',
  },

  // ── Legal ──────────────────────────────────────────────────
  // TODO: Add your GST number
  gst: 'TODO_YOUR_GST_NUMBER',

  // ── Business hours (for JSON-LD) ──────────────────────────
  // TODO: Confirm your actual business hours
  openingHours: 'Mo-Sa 09:00-18:00',

  // ── SEO defaults ──────────────────────────────────────────
  seo: {
    gu: {
      title: 'સોલાર પેનલ ઇન્સ્ટોલેશન સુરત | Solvix Renewable Energy',
      description:
        'સુરત અને ગુજરાતમાં રેસિડેન્શિઅલ, ઇન્ડસ્ટ્રિઅલ અને કોમર્શિઅલ સોલાર ઇન્સ્ટોલેશન. PM Surya Ghar સબસિડી સહાય. Solvix Renewable Energy.',
    },
    en: {
      title: 'Solar Panel Installation in Surat | Solvix Renewable Energy',
      description:
        'Residential, industrial & commercial solar installation in Surat and Gujarat. PM Surya Ghar subsidy support. Full EPC service. Solvix Renewable Energy.',
    },
  },

  // ── Google Maps embed (lazy loaded) ───────────────────────
  // TODO: Replace with your actual Google Maps embed URL from maps.google.com > Share > Embed
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.123456789!2d72.8500!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEwJzEzLjIiTiA3MsKwNTEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin',
};

export default SITE;
