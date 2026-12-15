import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ANNOUNCEMENTS } from '@/data/home'

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (dismissed || ANNOUNCEMENTS.length <= 1) return undefined
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [dismissed])

  if (dismissed || ANNOUNCEMENTS.length === 0) return null

  const step = (delta) => {
    setIndex((prev) => (prev + delta + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
  }

  return (
    <div
      role="region"
      aria-label="Store announcements"
      className="relative z-40 border-b border-plum-deep/20 bg-ink text-mist"
    >
      <Container className="flex min-h-9 items-center justify-between gap-3 py-1.5 text-xs tracking-wide">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous announcement"
          className="hidden cursor-pointer p-1 text-mist/75 transition-colors hover:text-white sm:inline-flex"
        >
          <ChevronLeft size={14} aria-hidden="true" />
        </button>

        <div className="flex-1 overflow-hidden text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="truncate text-[11px] uppercase tracking-[0.16em] text-mist/95 sm:text-xs"
            >
              {ANNOUNCEMENTS[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next announcement"
            className="hidden cursor-pointer p-1 text-mist/75 transition-colors hover:text-white sm:inline-flex"
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement"
            className="cursor-pointer p-1 text-mist/75 transition-colors hover:text-white"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </div>
  )
}
