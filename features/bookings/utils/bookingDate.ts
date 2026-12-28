'use client'

import { useSyncExternalStore } from 'react'

const emptySubscribe = () => () => {}

/**
 * Formats a Date in the user's local timezone as YYYY-MM-DD.
 */
export function getTodayBookingDate(now: Date = new Date()): string {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Hydrates the client's local today date string safely without SSR mismatch.
 */
export function useTodayBookingDate(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => getTodayBookingDate(),
    () => ''
  )
}

/**
 * Checks whether a YYYY-MM-DD booking date falls strictly before today.
 */
export function isPastBookingDate(
  value: string | null | undefined,
  todayDate: string = getTodayBookingDate()
): boolean {
  const trimmed = value?.trim() ?? ''
  if (!trimmed || !todayDate) return false
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return false
  return trimmed < todayDate
}

const DEFAULT_BOOKING_TIME = '18:00:00'

/**
 * Normalizes a time string (e.g. "18:00" or "18:00:00") to backend `TimeOnly` ("HH:mm:ss").
 */
export function normalizeBookingTime(
  value: string | null | undefined,
  fallback: string = DEFAULT_BOOKING_TIME
): string {
  const trimmed = value?.trim() ?? ''
  if (/^\d{2}:\d{2}:\d{2}$/.test(trimmed)) {
    return trimmed
  }
  if (/^\d{2}:\d{2}$/.test(trimmed)) {
    return `${trimmed}:00`
  }
  return fallback
}

/**
 * Formats a backend time string ("HH:mm:ss") for concise UI display ("HH:mm").
 */
export function formatBookingTimeDisplay(
  value: string | null | undefined
): string {
  const trimmed = value?.trim() ?? ''
  const match = /^(\d{2}:\d{2})(?::\d{2})?$/.exec(trimmed)
  return match ? match[1] : trimmed
}
