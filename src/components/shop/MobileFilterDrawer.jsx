import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import FilterSidebar from './FilterSidebar'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function MobileFilterDrawer({
  open,
  onClose,
  resultCount,
  filters,
  priceBounds,
  hasActiveFilters,
  onToggleCategory,
  onToggleConcern,
  onPriceChange,
  onToggleInStock,
  onClearAll,
}) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const panel = panelRef.current
    const previouslyFocused = document.activeElement
    panel?.querySelector(FOCUSABLE)?.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') return onClose()
      if (event.key !== 'Tab' || !panel) return
      const items = panel.querySelectorAll(FOCUSABLE)
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="filter-scrim"
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.div
            key="filter-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
            className="fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col bg-mist"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-wisteria/60 px-6 py-4">
              <h2 className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-ink">
                Refine Catalogue
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="-mr-2 cursor-pointer p-2 text-ink transition-colors hover:text-plum"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <FilterSidebar
                embedded
                filters={filters}
                priceBounds={priceBounds}
                hasActiveFilters={hasActiveFilters}
                onToggleCategory={onToggleCategory}
                onToggleConcern={onToggleConcern}
                onPriceChange={onPriceChange}
                onToggleInStock={onToggleInStock}
                onClearAll={onClearAll}
              />
            </div>

            <div className="flex items-center gap-3 border-t border-wisteria/60 bg-white px-6 py-4">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="h-11 cursor-pointer rounded-sm border border-wisteria px-4 text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-plum hover:text-plum"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="h-11 flex-1 cursor-pointer rounded-sm bg-plum px-4 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-plum-deep"
              >
                View {resultCount} {resultCount === 1 ? 'result' : 'results'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
