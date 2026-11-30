/**
 * analytics.js — Google Analytics 4 event dispatcher.
 * Only dispatches when window.gtag is available.
 */
export function fireAnalyticsEvent(eventName, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params)
    }
  } catch (err) {
    // Graceful silent fallback
    console.debug('[Analytics Error]', err)
  }
}

