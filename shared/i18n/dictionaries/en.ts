import type { TranslationDictionary } from '../types'
import { enPages } from './en/pages'
import { enSections } from './en/sections'

export const en: TranslationDictionary = {
  ...enSections,
  ...enPages,
}
