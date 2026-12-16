/**
 * Normalise a user-entered job link.
 * Returns '' for empty input, a safe https/http URL string, or null when the
 * value cannot be made into a safe web link (e.g. javascript: URLs).
 */
export function normalizeUrl(value) {
  const raw = (value || '').trim()
  if (!raw) return ''
  const candidate = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`
  try {
    const url = new URL(candidate)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    if (!url.hostname.includes('.')) return null
    return url.toString()
  } catch {
    return null
  }
}

export const isEmail = (value = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
