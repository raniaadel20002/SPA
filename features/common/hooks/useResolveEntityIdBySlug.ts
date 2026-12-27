'use client'

import { useQueries, type QueryKey } from '@tanstack/react-query'
import type { ApiResponse } from '@/models/common/api'
import type { LocaleCode } from '@/shared/i18n'
import {
  findMatchedEntityId,
  getFallbackLocales,
  parseNumericSlug,
} from '@/shared/utils/slug'

interface UseResolveEntityIdOptions<T extends { id: number }> {
  slug: string
  activeLocale: LocaleCode
  getQueryKey: (locale: LocaleCode) => QueryKey
  fetchList: (locale: LocaleCode) => Promise<ApiResponse<T[]>>
  getLabel: (item: T) => string
}

/**
 * Resolves a route slug to its entity ID, checking the active locale first
 * and falling back to other supported locales if the user switched languages
 * while viewing a slug generated in a previous language.
 */
export function useResolveEntityIdBySlug<T extends { id: number }>({
  slug,
  activeLocale,
  getQueryKey,
  fetchList,
  getLabel,
}: UseResolveEntityIdOptions<T>) {
  const numericId = parseNumericSlug(slug)
  const fallbackLocales = getFallbackLocales(activeLocale)

  const [primaryQuery] = useQueries({
    queries: [
      {
        queryKey: getQueryKey(activeLocale),
        queryFn: () => fetchList(activeLocale),
        enabled: numericId === null,
      },
    ],
  })

  const primaryId =
    numericId === null
      ? findMatchedEntityId(primaryQuery.data?.data, slug, getLabel)
      : null

  const shouldCheckFallbacks =
    numericId === null &&
    primaryQuery.status !== 'pending' &&
    primaryId === null

  const fallbackQueries = useQueries({
    queries: fallbackLocales.map((locale) => ({
      queryKey: getQueryKey(locale),
      queryFn: () => fetchList(locale),
      enabled: shouldCheckFallbacks,
    })),
  })

  const fallbackId = shouldCheckFallbacks
    ? (fallbackQueries
        .map((query) => findMatchedEntityId(query.data?.data, slug, getLabel))
        .find((matchedId): matchedId is number => matchedId !== null) ?? null)
    : null

  const id = numericId ?? primaryId ?? fallbackId ?? 0
  const isResolving =
    numericId === null &&
    (primaryQuery.status === 'pending' ||
      (shouldCheckFallbacks &&
        fallbackId === null &&
        fallbackQueries.some((query) => query.status === 'pending')))

  return {
    id,
    numericId,
    isResolving,
    primaryData: primaryQuery.data,
  }
}
