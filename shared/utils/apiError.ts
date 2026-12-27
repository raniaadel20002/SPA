import axios from 'axios'
import type { ProblemDetails } from '@/models/common/api'

const SESSION_EXPIRED_FALLBACK_MESSAGE =
  'Your session has expired. Please log in again.'
const FORBIDDEN_FALLBACK_MESSAGE =
  'Access denied. SuperAdmin permission is required for this action.'
const NETWORK_FALLBACK_MESSAGE =
  'Unable to reach the server. Please check your connection and try again.'
const SERVER_FALLBACK_MESSAGE =
  'Unable to complete your request. Please try again.'

const RAW_TECHNICAL_PATTERNS = [
  /^network error$/i,
  /^failed to fetch$/i,
  /^timeout of \d+ms exceeded$/i,
  /^request failed with status code \d+$/i,
]

function getNonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0
    ? value.trim()
    : null
}

function isRawTechnicalMessage(message: string): boolean {
  return RAW_TECHNICAL_PATTERNS.some((pattern) => pattern.test(message))
}

function extractValidationErrors(errors: unknown): string | null {
  if (!errors || typeof errors !== 'object') {
    return null
  }

  for (const value of Object.values(errors)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        const text = getNonEmptyString(item)
        if (text) return text
      }
    } else {
      const text = getNonEmptyString(value)
      if (text) return text
    }
  }

  return null
}

function extractResponseMessage(data: unknown): string | null {
  if (typeof data === 'string') {
    const text = getNonEmptyString(data)
    if (text && !isRawTechnicalMessage(text)) {
      return text
    }
    return null
  }

  if (data && typeof data === 'object') {
    const payload = data as ProblemDetails & {
      message?: unknown
      Message?: unknown
      Detail?: unknown
      Title?: unknown
      errors?: unknown
      Errors?: unknown
    }
    const candidates = [
      payload.message,
      payload.Message,
      payload.detail,
      payload.Detail,
      extractValidationErrors(payload.errors ?? payload.Errors),
      payload.title,
      payload.Title,
    ]
    for (const candidate of candidates) {
      const text = getNonEmptyString(candidate)
      if (text && !isRawTechnicalMessage(text)) {
        return text
      }
    }
  }

  return null
}

/**
 * Extracts a backend-provided error message from an Axios/ProblemDetails or
 * standard Error. Checks HTTP status codes first (e.g. 401 session expiration)
 * before handling actual network failures separately.
 */
export function extractApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status

    if (status === 401) {
      return (
        extractResponseMessage(error.response?.data) ??
        SESSION_EXPIRED_FALLBACK_MESSAGE
      )
    }

    if (status === 403) {
      return (
        extractResponseMessage(error.response?.data) ?? FORBIDDEN_FALLBACK_MESSAGE
      )
    }

    if (error.response) {
      return (
        extractResponseMessage(error.response.data) ?? SERVER_FALLBACK_MESSAGE
      )
    }

    return NETWORK_FALLBACK_MESSAGE
  }

  if (error instanceof Error) {
    const message = getNonEmptyString(error.message)
    if (message) {
      return isRawTechnicalMessage(message)
        ? NETWORK_FALLBACK_MESSAGE
        : message
    }
  }

  return SERVER_FALLBACK_MESSAGE
}
