import type { LocaleCode } from '@/shared/i18n'

/**
 * Converts a display name or title into a URL-safe, SEO-friendly slug.
 */
export function toSlug(value: string): string {
  const normalized = value
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')

  return normalized || encodeURIComponent(value.trim())
}

/**
 * Checks whether an entity name or title matches a route slug parameter.
 */
export function matchesSlug(nameOrTitle: string, slug: string): boolean {
  let decoded = slug
  try {
    decoded = decodeURIComponent(slug)
  } catch {
    decoded = slug
  }

  const normalizedSlug = decoded.trim().toLowerCase()
  return (
    toSlug(nameOrTitle) === normalizedSlug ||
    nameOrTitle.trim().toLowerCase() === normalizedSlug
  )
}

/**
 * Parses a route slug as a positive integer ID if numeric, otherwise null.
 */
export function parseNumericSlug(slug: string): number | null {
  const parsed = Number(slug)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null
}

/**
 * Ordered fallback locales excluding the active locale, prioritizing English first.
 */
export function getFallbackLocales(activeLocale: LocaleCode): LocaleCode[] {
  return (['en', 'fr', 'de'] as const).filter((code) => code !== activeLocale)
}

/**
 * Finds an entity's numeric ID in a localized list by matching its slug.
 */
export function findMatchedEntityId<T extends { id: number }>(
  items: readonly T[] | undefined,
  slug: string,
  getLabel: (item: T) => string
): number | null {
  if (!items || items.length === 0) return null
  return items.find((item) => matchesSlug(getLabel(item), slug))?.id ?? null
}
