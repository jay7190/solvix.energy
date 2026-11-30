# Solvix Renewable Energy — Official Website

> **Tagline:** Harnessing Nature's Power (કુદરતની શક્તિનો ઉપયોગ)  
> **Production URL:** [https://solvix.energy](https://solvix.energy)  
> **Tech Stack:** React 18, Vite 5, React Router 6, React Helmet Async, Vitest, Testing Library

Production-ready, ultra-fast, mobile-first, and SEO-optimized website built specifically for **Solvix Renewable Energy**, a solar EPC firm based in Surat, Gujarat.

---

## Table of Contents

1. [Quick Start (Run Locally)](#1-quick-start-run-locally)
2. [Running Unit Tests](#2-running-unit-tests)
3. [Building for Production & Preview](#3-building-for-production--preview)
4. [Where to Edit Everything](#4-where-to-edit-everything)
   - [Business Details & NAP](#a-business-details--nap)
   - [Translations (Gujarati & English)](#b-translations-gujarati--english)
   - [Solar Savings Calculator Constants](#c-solar-savings-calculator-constants)
   - [FAQ Questions & Answers](#d-faq-questions--answers)
   - [Project Photos & Gallery](#e-project-photos--gallery)
   - [Customer Testimonials](#f-customer-testimonials)
   - [Logo, Favicons & Social Share Image](#g-logo-favicons--social-share-image)
5. [SEO & Pre-Rendering Architecture](#5-seo--pre-rendering-architecture)
6. [Deployment Guide](#6-deployment-guide)
   - [Deploying to Vercel](#deploying-to-vercel)
   - [Deploying to Netlify](#deploying-to-netlify)
   - [Connecting the Custom Domain (`solvix.energy`)](#connecting-the-custom-domain-solvixenergy)
7. [Post-Launch Local SEO Checklist](#7-post-launch-local-seo-checklist)
8. [Manual Updates Required Before Launch](#8-manual-updates-required-before-launch)

---

## 1. Quick Start (Run Locally)

Make sure you have [Node.js](https://nodejs.org) (v18 or v20+) installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser:
- `http://localhost:5173/` loads the **Gujarati** version (default)
- `http://localhost:5173/en/` loads the **English** version
- Toggling the language switch in the header will navigate smoothly between both crawlable URLs.

---

## 2. Running Unit Tests

The test suite is powered by **Vitest** and **@testing-library/react**.

```bash
# Run all unit tests once
npm test

# Run tests in interactive watch mode
npm run test:watch
```

### What is tested:
- **Calculator Logic (`src/utils/__tests__/calculator.test.js`)**: Formulas ($bill / 7$, $kW = \lceil units / 120 \rceil$, cost, subsidy tiers, 90% savings, payback period, input boundary clamping).
- **Formatters (`src/utils/__tests__/format.test.js`)**: Indian currency format (e.g. ₹1,23,456), plain Indian number formatting, kW and payback year formatting in English and Gujarati.
- **Lead Submission (`src/utils/__tests__/submitLead.test.js`)**: Lead text generation, WhatsApp URL formatting, field inclusion, window opening.
- **Calculator UI (`src/components/__tests__/Calculator.test.jsx`)**: Slider and number field interaction, real-time recalculation, scrolling to contact form with pre-filled bill.
- **Quote Form (`src/components/__tests__/QuoteForm.test.jsx`)**: Form validation, 10-digit Indian mobile number validation, anti-spam honeypot mechanism, submission trigger.
- **FAQ Accordion (`src/components/__tests__/Faq.test.jsx`)**: Renders all 10 questions, toggle behavior, ARIA accessibility attributes.
- **Header (`src/components/__tests__/Header.test.jsx`)**: Navigation links, crawlable language toggle (`/` ↔ `/en/`), responsive hamburger menu.
- **Testimonials (`src/components/__tests__/Testimonials.test.jsx`)**: Verifies that the section stays hidden when no real reviews are present (no fake reviews).
- **Data Integrity (`src/data/__tests__/dataIntegrity.test.js`)**: Verifies NAP consistency, language key parity, and FAQ count.

---

## 3. Building for Production & Preview

```bash
# Build the production bundle
npm run build

# Preview the production build locally
npm run preview
```

The optimized static files are emitted into the `dist/` directory.

---

## 4. Where to Edit Everything

All content, business details, and configuration are centralized into single easy-to-edit files in `src/data/`:

### A. Business Details & NAP
Edit: `src/data/site.js`
- **Phone numbers**: Update primary and secondary numbers.
- **Email**: Update `info@solvix.energy`.
- **Address**: `A-38, MTC, Hazira Road, Surat - 394150, Gujarat, India`.
- **Service Areas**: Cities list for local Gujarat SEO.
- **Social Links**: Facebook, Instagram, YouTube, LinkedIn, Google Business Profile URL.
- **Google Maps Embed URL**: Update `mapsEmbedUrl` with your exact Google Maps embed URL.
- **GST Number**: Add your GST registration number.

### B. Translations (Gujarati & English)
Edit: `src/data/translations.js`
- Contains all UI copy in natural, spoken Gujarati (`gu`) and English (`en`).
- Edit buttons, hero text, section headings, form labels, or error messages here.

### C. Solar Savings Calculator Constants
Edit: `src/utils/calculator.js` (and `src/components/Calculator.jsx`)
All constants are located at the very top:
```javascript
export const SOLAR_CONSTANTS = {
  TARIFF_PER_UNIT: 7,         // Average electricity tariff (INR / unit)
  UNITS_PER_KW_MONTHLY: 120,  // Monthly generation per kW (kWh / month)
  COST_PER_KW: 60000,         // Turnkey cost per kW before subsidy
  SUBSIDY_PER_KW_TIER1: 30000,// Subsidy for 1 kW and 2 kW
  MAX_SUBSIDY_CAP: 78000,     // Max central subsidy for 3 kW+
  SAVING_FACTOR: 0.9,         // ~90% bill reduction
  DEFAULT_BILL: 3000,
  MIN_BILL: 500,
  MAX_BILL: 30000,
}
```

### D. FAQ Questions & Answers
Edit: `src/data/faq.js`
- Contains 10 real questions and answers in Gujarati and English.
- The `FAQPage` JSON-LD schema is automatically generated from this file.

### E. Project Photos & Gallery
Edit: `src/data/projects.js` and `src/data/images.js`
- Replace Unsplash URLs with your own project photos.
- Each project object supports: `id`, `titleEn`, `titleGu`, `sector` (`residential` | `industrial` | `commercial`), `image`, `altEn`, `altGu`.

### F. Customer Testimonials
Edit: `src/data/testimonials.js`
- By default, this array is empty: `[]`.
- The testimonials section **remains completely hidden** until you add real reviews.
- Once you have real customer feedback, add entries like:
```javascript
{
  id: 1,
  nameEn: 'Pravin Patel',
  nameGu: 'પ્રવીણભાઈ પટેલ',
  cityEn: 'Adajan, Surat',
  cityGu: 'અડાજણ, સુરત',
  textEn: 'Solvix handled our 5 kW rooftop installation smoothly. Subsidy was credited in 35 days.',
  textGu: 'Solvix દ્વારા અમારા ઘરે 5 kW સોલાર પ્લાન્ટ લગાવ્યો. સબસિડીનું કામ ખૂબ જ ઝડપથી થઈ ગયું.',
}
```

### G. Logo, Favicons & Social Share Image
Place your files in `public/`:
1. `public/logo.jpg` — Your official logo on a black background.
2. `public/og-image.jpg` — Social share image (1200 x 630 pixels) for WhatsApp, Facebook, LinkedIn, Twitter previews.
3. `public/favicon.ico`, `public/favicon-32x32.png`, `public/favicon-16x16.png`, `public/apple-touch-icon.png` (180x180), `public/favicon-192x192.png`, `public/favicon-512x512.png`.

---

## 5. SEO & Pre-Rendering Architecture

1. **Dual Crawlable URLs**:
   - `/` = Default Gujarati version with `<html lang="gu">`
   - `/en/` = English version with `<html lang="en">`
2. **Canonical & Hreflang Tags**:
   - Both pages link to each other with `hreflang="gu"`, `hreflang="en"`, and `hreflang="x-default"` pointing to `/`.
3. **Structured Data (JSON-LD)**:
   - Validated `HomeAndConstructionBusiness` (LocalBusiness) schema with complete NAP details, geo-coordinates, and `areaServed` cities.
   - `Organization` & `WebSite` schemas.
   - Dynamic `FAQPage` schema generated directly from `faq.js`.
4. **Technical SEO Files**:
   - `public/robots.txt`: Allows all crawlers and points to `https://solvix.energy/sitemap.xml`.
   - `public/sitemap.xml`: Complete XML sitemap listing `/`, `/en/`, `/privacy/`, and `/terms/`.
   - `public/site.webmanifest`: Progressive Web App (PWA) manifest.
5. **Core Web Vitals & Accessibility**:
   - WCAG AA compliant contrast ratio on deep forest green and lime accents.
   - All interactive touch targets are at least 48px.
   - Fast, fluid typography using `clamp()`.
   - Single memorable animation (rotating sun & floating panels) respects `prefers-reduced-motion`.

---

## 6. Deployment Guide

### Deploying to Vercel
1. Push your repository to GitHub or GitLab.
2. Import the repository in [Vercel](https://vercel.com).
3. The project includes `vercel.json` pre-configured with SPA route fallbacks, security headers, and automatic `www` to non-`www` 301 redirects.
4. Framework Preset: **Vite**.
5. Build Command: `npm run build`.
6. Output Directory: `dist`.

### Deploying to Netlify
1. Connect your repository in [Netlify](https://netlify.com).
2. The project includes `netlify.toml` pre-configured for SPA rewrites, security headers, and domain redirects.
3. Build Command: `npm run build`.
4. Publish Directory: `dist`.

### Connecting the Custom Domain (`solvix.energy`)
1. In your domain registrar (e.g. Namecheap, GoDaddy, Cloudflare, Google Domains):
   - Add an **A Record**:
     - Host: `@`
     - Value: `76.76.21.21` (for Vercel) or `75.2.60.5` (for Netlify)
   - Add a **CNAME Record**:
     - Host: `www`
     - Value: `cname.vercel-dns.com` (or Netlify equivalent)
2. In Vercel / Netlify dashboard:
   - Add `solvix.energy` as the primary production domain.
   - Redirect `www.solvix.energy` → `https://solvix.energy` (301 Permanent).
   - SSL / HTTPS certificates will be issued automatically via Let's Encrypt.

---

## 7. Post-Launch Local SEO Checklist

1. **Claim Google Business Profile (GBP)**:
   - Create or claim your profile with the EXACT name: **Solvix Renewable Energy**.
   - Use the exact same address: `A-38, MTC, Hazira Road, Surat - 394150, Gujarat, India`.
   - Use the primary phone: `+91 97279 76600`.
   - Add website URL: `https://solvix.energy`.
2. **Google Search Console**:
   - Add `https://solvix.energy` as a property.
   - Verify domain ownership via DNS TXT record or HTML meta tag in `index.html`.
   - Submit the sitemap: `https://solvix.energy/sitemap.xml`.
3. **Google Analytics 4**:
   - Create a GA4 property and copy your `G-XXXXXXXXXX` measurement ID.
   - Add `VITE_GA_ID=G-XXXXXXXXXX` into your `.env.local` or hosting provider environment variables.
4. **Gather Authentic Customer Reviews**:
   - After completing each rooftop installation, share your direct Google Review link with the client.
   - Never buy or generate fake reviews.

---

## 8. Manual Updates Required Before Launch

| Item | File Location | Description |
|---|---|---|
| **Logo** | `public/logo.jpg` | Place your high-res logo file (black background). |
| **OG Image** | `public/og-image.jpg` | 1200x630 pixel social share preview image. |
| **Email** | `src/data/site.js` | Update placeholder `info@solvix.energy` if using another email. |
| **GST Number** | `src/data/site.js` | Replace `TODO_YOUR_GST_NUMBER` with your official GSTIN. |
| **Social Links** | `src/data/site.js` | Update Facebook, Instagram, YouTube, LinkedIn URLs. |
| **Google Maps** | `src/data/site.js` | Paste your Google Maps embed URL into `mapsEmbedUrl`. |
| **Project Photos**| `src/data/projects.js` | Replace placeholder photos with real photos of your Surat/Hazira projects. |
| **Warranty & Brands**| `src/data/faq.js` | Confirm exact panel brands (e.g. Adani, Waaree, Goldi) and inverter warranties. |
| **Search Console**| `index.html` | Paste `<meta name="google-site-verification" content="..." />`. |
| **Google Analytics**| `.env.example` / Host | Set `VITE_GA_ID=G-XXXXXXXXXX`. |

