import type { TranslationDictionary } from '../types'
import { frPages } from './fr/pages'
import { frSections } from './fr/sections'

export const fr: TranslationDictionary = {
  ...frSections,
  ...frPages,
}
