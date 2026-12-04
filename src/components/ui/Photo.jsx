import { cn } from '../../utils/cn'
import { useLanguage } from '../../context/LanguageContext'

/**
 * Photo — a school photo from data/photos.js: responsive WebP (srcSet),
 * lazy-loaded, fixed aspect ratio so nothing shifts while it loads.
 */
export default function Photo({ photo, sizes = '100vw', className, eager = false }) {
  const { language } = useLanguage()
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      alt={language === 'en' ? photo.altEn : photo.alt}
      width={480}
      height={600}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={cn('block w-full object-cover rounded-lg bg-linen', className)}
    />
  )
}
