import { de } from './dictionaries/de'
import { en } from './dictionaries/en'
import { fr } from './dictionaries/fr'
import {
  normalizeLocale,
  SUPPORTED_LOCALES,
  type LocaleCode,
} from './locales'
import type { TranslationDictionary } from './types'

const DICTIONARIES: Record<LocaleCode, TranslationDictionary> = {
  en,
  de,
  fr,
}

export function getTranslations(local?: string): TranslationDictionary {
  return DICTIONARIES[normalizeLocale(local)]
}

export { normalizeLocale, SUPPORTED_LOCALES }
export type { LocaleCode, TranslationDictionary }
