import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

// Pages — lazy loaded for code splitting
const Home = lazy(() => import('./pages/Home.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const Privacy = lazy(() => import('./pages/Privacy.jsx'))
const Terms = lazy(() => import('./pages/Terms.jsx'))

// Loading fallback
function PageLoader() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
      <div className="loader-ring" aria-label="Loading..." />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Gujarati (default) */}
            <Route path="/" element={<Home lang="gu" />} />
            {/* English */}
            <Route path="/en/" element={<Home lang="en" />} />
            <Route path="/en" element={<Home lang="en" />} />
            {/* Legal pages */}
            <Route path="/privacy/" element={<Privacy lang="gu" />} />
            <Route path="/en/privacy/" element={<Privacy lang="en" />} />
            <Route path="/terms/" element={<Terms lang="gu" />} />
            <Route path="/en/terms/" element={<Terms lang="en" />} />
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  )
}
