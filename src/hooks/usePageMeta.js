import { useEffect } from 'react'
import translations from '../data/translations'
import { useLanguage } from '../context/languageStore'

/* Tab title and meta description for one page, in the chosen language
   (translations.<lang>.meta.<page>). */
export function usePageMeta(page) {
  const { language } = useLanguage()
  useEffect(() => {
    const meta = translations[language]?.meta?.[page]
    if (!meta) return
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [language, page])
}
