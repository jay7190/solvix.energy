/**
 * submitLead.js — Central lead submission handler.
 *
 * Current implementation constructs a formatted WhatsApp message and opens wa.me.
 * To swap with email, webhook, Google Sheets or a backend API later,
 * simply change this function while keeping the signature unchanged.
 *
 * @param {Object} fields - Form fields
 * @param {string} fields.name - Full name
 * @param {string} fields.mobile - 10-digit mobile number
 * @param {string} fields.city - City
 * @param {string} fields.type - Customer type ('residential' | 'industrial' | 'commercial')
 * @param {string|number} [fields.bill] - Monthly electricity bill
 * @param {string} [fields.message] - Optional message
 * @param {string} whatsappNumber - Destination WhatsApp number (e.g. '919727976600')
 * @returns {string} The formatted message URL
 */
export function buildWhatsAppLeadMessage(fields) {
  const typeMap = {
    residential: 'Residential (Home Rooftop / ઘર વપરાશ)',
    industrial: 'Industrial (Factory / Plant / ઉદ્યોગ)',
    commercial: 'Commercial (Office / Complex / વેપાર)',
  }

  const lines = [
    '🌞 *Solvix Renewable Energy — New Solar Enquiry*',
    '--------------------------------------',
    `👤 *Name:* ${fields.name.trim()}`,
    `📱 *Mobile:* ${fields.mobile.trim()}`,
    `📍 *City:* ${fields.city.trim()}`,
    `🏢 *Type:* ${typeMap[fields.type] || fields.type}`,
    fields.bill ? `⚡ *Monthly Bill:* ₹${fields.bill}` : null,
    fields.message && fields.message.trim() ? `💬 *Message:* ${fields.message.trim()}` : null,
    '--------------------------------------',
    'Sent via https://solvix.energy',
  ].filter(Boolean)

  return lines.join('\n')
}

export default function submitLead(fields, whatsappNumber = '919727976600') {
  const message = buildWhatsAppLeadMessage(fields)
  const encoded = encodeURIComponent(message)
  const url = `https://wa.me/${whatsappNumber}?text=${encoded}`

  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return url
}

