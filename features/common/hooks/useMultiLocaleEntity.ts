'use client'

import { useQueries, type QueryKey } from '@tanstack/react-query'
import type { ApiResponse } from '@/models/common/api'

export type EditLocale = 'en' | 'de' | 'fr'

const EDIT_LOCALES: ReadonlyArray<EditLocale> = ['en', 'de', 'fr']

interface UseMultiLocaleEntityOptions<T> {
  enabled: boolean
  getQueryKey: (locale: EditLocale) => QueryKey
  fetchByLocale: (locale: EditLocale) => Promise<ApiResponse<T>>
}

/**
 * Fetches EN, DE, and FR representations of an entity when opening an Edit form.
 * Uses an isolated `'edit'` key suffix and `gcTime: 0` so reopening Edit always
 * reads fresh server translations without resetting inputs while typing.
 */
export function useMultiLocaleEntity<T>({
  enabled,
  getQueryKey,
  fetchByLocale,
}: UseMultiLocaleEntityOptions<T>) {
  const queries = useQueries({
    queries: EDIT_LOCALES.map((locale) => ({
      queryKey: [...getQueryKey(locale), 'edit'] as const,
      queryFn: () => fetchByLocale(locale),
      enabled,
      staleTime: 0,
      gcTime: 0,
      refetchOnWindowFocus: false,
    })),
  })

  const [enQuery, deQuery, frQuery] = queries
  const isLoading = enabled && queries.some((query) => query.isPending)

  return {
    en: enQuery.data?.data,
    de: deQuery.data?.data,
    fr: frQuery.data?.data,
    isLoading,
  }
}
