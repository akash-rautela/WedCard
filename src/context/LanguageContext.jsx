import { useCallback, useEffect, useState } from 'react'
import { TRANSLATIONS } from '../data/translations'
import { LanguageContext } from './languageStore'

/**
 * Provides active wedding invitation language ('en' | 'hi') across all 12 sections
 * and keeps <html lang="..."> synchronized for accessibility & Devanagari rendering.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'))
  }, [])

  const value = {
    lang,
    isHindi: lang === 'hi',
    t: TRANSLATIONS[lang] || TRANSLATIONS.en,
    toggleLanguage,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
