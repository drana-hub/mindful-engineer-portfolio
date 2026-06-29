export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

/**
 * True when a backend URL is configured. In local dev without a .env this is
 * false, so callers can skip live requests (which would otherwise hit the
 * dev proxy and log ECONNREFUSED).
 */
export const isApiConfigured = Boolean(API_BASE_URL)

export function apiUrl(path) {
  return `${API_BASE_URL}${path}`
}

export async function fetchJson(path, options) {
  const response = await fetch(apiUrl(path), options)
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }
  return response.json()
}
