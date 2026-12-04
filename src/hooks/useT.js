import { useLanguage } from '../context/languageStore'
import translations from '../data/translations'

export function useT() {
  const { language } = useLanguage()
  return translations[language] || translations.fr
}
