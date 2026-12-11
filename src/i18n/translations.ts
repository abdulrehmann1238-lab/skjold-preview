import { en } from './en'
import { da } from './da'

export type Language = 'en' | 'da'
export type Translations = typeof en

export const translations: Record<Language, Translations> = {
  en,
  da,
}
