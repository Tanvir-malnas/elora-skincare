import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { getFaqCategoryLabel } from '@/data/faqs'

export default function FAQAccordion({
  items,
  defaultOpenId = null,
  showCategory = false,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [openId, setOpenId] = useState(defaultOpenId)

  return (
    <div className="border-t border-wisteria/60">
      {items.map((item) => {
        const isOpen = openId === item.id
        const buttonId = `faq-trigger-${item.id}`
        const panelId = `faq-panel-${item.id}`

        return (
          <div key={item.id} className="border-b border-wisteria/60">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                className="group flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left transition-colors hover:text-plum"
              >
                <span className="min-w-0 flex-1">
                  {showCategory && (
                    <span className="mb-1 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-plum">
                      {getFaqCategoryLabel(item.category)}
                    </span>
                  )}
                  <span className="block font-display text-xl leading-snug text-ink transition-colors group-hover:text-plum sm:text-2xl">
                    {item.question}
                  </span>
                </span>

                {/* Subtle plus / minus icon transition */}
                <span
                  aria-hidden="true"
                  className="relative mt-2 inline-flex h-5 w-5 shrink-0 items-center justify-center text-plum"
                >
                  <span className="h-[1.5px] w-3.5 bg-current" />
                  <motion.span
                    initial={false}
                    animate={{
                      rotate: isOpen ? 90 : 0,
                      opacity: isOpen ? 0 : 1,
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute h-3.5 w-[1.5px] bg-current"
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key={panelId}
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-ink-soft sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
