import type { TranslationDictionary } from '../types'
import { dePages } from './de/pages'
import { deSections } from './de/sections'

export const de: TranslationDictionary = {
  ...deSections,
  ...dePages,
}
