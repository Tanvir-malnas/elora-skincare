import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

export default function ProductGallery({ images = [], productName }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const triggerRef = useRef(null)
  const closeBtnRef = useRef(null)

  const safeIndex = selectedIndex < images.length ? selectedIndex : 0
  const activeImage = images[safeIndex] ?? null

  useEffect(() => {
    if (!lightboxOpen) return undefined

    const previouslyFocused = document.activeElement
    closeBtnRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false)
        return
      }
      if (event.key === 'Tab') {
        event.preventDefault()
        closeBtnRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [lightboxOpen])

  if (!activeImage) return null

  return (
    <div>
      <div className="group relative aspect-[4/5] overflow-hidden border border-wisteria/60 bg-white">
        <img
          src={activeImage.src}
          alt={activeImage.alt}
          width={activeImage.width}
          height={activeImage.height}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Inspect larger image of ${productName}`}
          className="absolute bottom-4 right-4 inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-wisteria/70 bg-mist/90 px-3 py-2 text-xs font-medium uppercase tracking-[0.12em] text-ink backdrop-blur-xs transition-colors hover:border-plum hover:text-plum"
        >
          <ZoomIn size={14} aria-hidden="true" />
          <span>Inspect</span>
        </button>
      </div>

      {/* Only render thumbnails when multiple distinct images exist */}
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3" role="list" aria-label="Product views">
          {images.map((img, idx) => {
            const active = idx === safeIndex
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View image ${idx + 1} of ${productName}`}
                aria-pressed={active}
                className={`aspect-[4/5] cursor-pointer overflow-hidden border bg-white transition-colors ${
                  active ? 'border-plum' : 'border-wisteria/50 hover:border-wisteria'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            )
          })}
        </div>
      )}

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} enlarged preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl border border-wisteria/60 bg-mist p-3 sm:p-4"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image preview"
                className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-wisteria/70 bg-white text-ink transition-colors hover:border-plum hover:text-plum"
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div className="aspect-[4/5] max-h-[82vh] w-full overflow-hidden bg-white">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  width={activeImage.width}
                  height={activeImage.height}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
