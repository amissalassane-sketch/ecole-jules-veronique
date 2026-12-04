import { createContext, useContext } from 'react'

/* The context object and its hook live apart from <LanguageProvider>, so the
   provider file exports components only and hot reload keeps one context
   (a mixed file was re-created on every edit: "useLanguage must be used
   within LanguageProvider" in development). */
export const LanguageContext = createContext(null)

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
