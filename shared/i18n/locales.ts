export type LocaleCode = 'en' | 'de' | 'fr'

export const SUPPORTED_LOCALES: ReadonlyArray<{
  code: LocaleCode
  shortLabel: string
  label: string
}> = [
  { code: 'en', shortLabel: 'EN', label: 'English' },
  { code: 'de', shortLabel: 'DE', label: 'Deutsch' },
  { code: 'fr', shortLabel: 'FR', label: 'Français' },
]

export function normalizeLocale(local?: string): LocaleCode {
  const normalized = local?.trim().toLowerCase()
  if (normalized === 'de') return 'de'
  if (normalized === 'fr') return 'fr'
  return 'en'
}
