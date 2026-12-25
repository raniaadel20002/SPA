import apiClient from '@/clientApi/apiConfig'

/**
 * Resolves a backend media URL (absolute or relative) against the centralized
 * Axios baseURL, returning null when no usable URL is provided.
 */
export function resolveMediaUrl(rawUrl?: string | null): string | null {
  const trimmed = rawUrl?.trim()
  if (!trimmed) return null
  if (
    /^(https?:)?\/\//i.test(trimmed) ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('/icons/') ||
    trimmed.startsWith('/home/')
  ) {
    return trimmed
  }
  const baseUrl = apiClient.defaults.baseURL
  if (!baseUrl) {
    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  }
  try {
    return new URL(trimmed, baseUrl).toString()
  } catch {
    return trimmed
  }
}
