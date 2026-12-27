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
