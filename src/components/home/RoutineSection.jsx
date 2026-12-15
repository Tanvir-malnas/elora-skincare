import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ShoppingBag } from 'lucide-react'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import useCart from '@/hooks/useCart'
import { ROUTINE_DATA } from '@/data/home'
import { getProductByIdOrSlug } from '@/services/productService'
import { productPath } from '@/config/routes'
import { formatPrice } from '@/utils/formatPrice'

export default function RoutineSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [addedId, setAddedId] = useState(null)
  const timerRef = useRef(null)
  const { addItem } = useCart()

  const activeStep = ROUTINE_DATA.steps[activeIndex]
  const activeProduct = getProductByIdOrSlug(activeStep.productId)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleQuickAdd = (productId) => {
    addItem(productId, 1)
    setAddedId(productId)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setAddedId(null), 1600)
  }

  return (
    <section
      id="ritual"
      aria-labelledby="ritual-heading"
      className="scroll-mt-24 border-y border-wisteria/50 bg-lilac/40 py-16 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Editorial portrait */}
          <Reveal className="lg:col-span-5">
            <div className="border border-wisteria/60 bg-white p-3">
              <div className="aspect-[4/5] overflow-hidden bg-mist">
                <img
                  src={ROUTINE_DATA.image.src}
                  alt={ROUTINE_DATA.image.alt}
                  width={ROUTINE_DATA.image.width}
                  height={ROUTINE_DATA.image.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 px-1 pb-1 text-xs tracking-wide text-ink-soft">
                Left to right: Cloud Barrier Cream, Wisteria Peptide Serum, Velvet Oat Cleanser.
              </p>
            </div>
          </Reveal>

          {/* Interactive 3-step ritual selector */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
              {ROUTINE_DATA.eyebrow}
            </p>
            <h2
              id="ritual-heading"
              className="mt-3 font-display text-3xl text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {ROUTINE_DATA.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {ROUTINE_DATA.description}
            </p>

            {/* Step selector tabs */}
            <div
              role="tablist"
              aria-label="Skincare routine steps"
              className="mt-8 grid grid-cols-3 border border-wisteria/60 bg-white/70"
            >
              {ROUTINE_DATA.steps.map((item, idx) => {
                const selected = idx === activeIndex
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    id={`ritual-tab-${item.step}`}
                    aria-selected={selected}
                    aria-controls={`ritual-panel-${item.step}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer border-r border-wisteria/50 px-2.5 py-3.5 text-left transition-colors last:border-r-0 sm:px-5 sm:py-4 ${
                      selected ? 'bg-plum text-white' : 'text-ink hover:bg-mist'
                    }`}
                  >
                    <span
                      className={`block text-[10px] uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.16em] ${
                        selected ? 'text-lilac' : 'text-ink-soft'
                      }`}
                    >
                      Step {item.step}
                    </span>
                    <span className="mt-1 block font-display text-lg sm:text-2xl">
                      {item.phase}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Active step detail card */}
            <div className="mt-4 border border-wisteria/60 bg-white p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeStep.step}
                  role="tabpanel"
                  id={`ritual-panel-${activeStep.step}`}
                  aria-labelledby={`ritual-tab-${activeStep.step}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-plum">
                      {activeStep.time}
                    </span>
                    {activeProduct && (
                      <span className="text-sm font-medium text-ink">
                        {formatPrice(activeProduct.price)} · {activeProduct.volume}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                    <Link
                      to={productPath(activeStep.productId)}
                      className="transition-colors hover:text-plum"
                    >
                      {activeStep.productName}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft sm:text-base">
                    {activeStep.note}
                  </p>

                  {activeProduct && (
                    <p className="mt-4 border-t border-wisteria/40 pt-4 text-xs leading-relaxed text-ink-soft">
                      How to apply: {activeProduct.usageInstructions}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(activeStep.productId)}
                      className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-sm bg-plum px-6 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-plum-deep"
                    >
                      {addedId === activeStep.productId ? (
                        <>
                          <Check size={15} aria-hidden="true" />
                          <span>Added to bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={15} aria-hidden="true" />
                          <span>Add step to bag</span>
                        </>
                      )}
                    </button>
                    <Button
                      to={productPath(activeStep.productId)}
                      variant="secondary"
                      size="sm"
                      className="h-11 px-5 text-xs uppercase tracking-[0.14em]"
                    >
                      Product details
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
