import { useContext } from 'react'
import { LanguageContext } from './languageStore'

export function useLanguage() {
  return useContext(LanguageContext)
}
