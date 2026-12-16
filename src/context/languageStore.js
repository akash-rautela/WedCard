import { createContext } from 'react'
import { TRANSLATIONS } from '../data/translations'

export const LanguageContext = createContext({
  lang: 'en',
  isHindi: false,
  t: TRANSLATIONS.en,
  toggleLanguage: () => {},
})
