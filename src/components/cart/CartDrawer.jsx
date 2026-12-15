import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import FreeShippingProgress from './FreeShippingProgress'
import useCart from '@/hooks/useCart'
import { ROUTES, productPath } from '@/config/routes'
import { formatPrice } from '@/utils/formatPrice'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function CartDrawer() {
  const {
    drawerOpen,
    closeDrawer,
    detailedItems,
    itemCount,
    pricing,
    setQuantity,
    removeItem,
  } = useCart()

  const panelRef = useRef(null)

  useEffect(() => {
    if (!drawerOpen) return undefined

    const panel = panelRef.current
    const previouslyFocused = document.activeElement
    panel?.querySelector(FOCUSABLE)?.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') return closeDrawer()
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
  }, [drawerOpen, closeDrawer])

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            key="cart-scrim"
            aria-hidden="true"
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-ink/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          <motion.div
            key="cart-drawer"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed inset-y-0 right-0 z-50 flex w-[92%] max-w-md flex-col border-l border-wisteria/60 bg-mist"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-wisteria/60 bg-white px-6 py-4">
              <div>
                <h2 className="font-display text-2xl text-ink">
                  Shopping Bag
                  <span className="ml-2 font-sans text-xs uppercase tracking-[0.14em] text-ink-soft">
                    ({itemCount})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="-mr-2 cursor-pointer p-2 text-ink transition-colors hover:text-plum"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {detailedItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center border border-wisteria/70 bg-white text-plum">
                  <ShoppingBag size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-3xl text-ink">Your bag is empty</h3>
                <p className="mt-2.5 max-w-xs text-sm text-ink-soft">
                  Discover our calm botanical formulations in frosted lavender glass.
                </p>
                <div className="mt-7">
                  <Button to={ROUTES.shop} onClick={closeDrawer}>
                    Explore Collection
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="border-b border-wisteria/50 px-5 py-3.5">
                  <FreeShippingProgress
                    compact
                    discountedSubtotal={pricing.discountedSubtotal}
                    remaining={pricing.remainingForFreeShipping}
                    progress={pricing.freeShippingProgress}
                    qualifies={pricing.qualifiesForFreeShipping}
                  />
                </div>

                {/* Items */}
                <ul className="flex-1 divide-y divide-wisteria/50 overflow-y-auto px-5">
                  {detailedItems.map((item) => {
                    const { product, quantity, maxAllowed, lineSubtotal } = item
                    const thumb = product.images[0]
                    return (
                      <li key={product.id} className="flex gap-4 py-4">
                        <Link
                          to={productPath(product.id)}
                          onClick={closeDrawer}
                          className="h-24 w-20 shrink-0 overflow-hidden border border-wisteria/60 bg-white"
                        >
                          {thumb && (
                            <img
                              src={thumb.src}
                              alt={thumb.alt}
                              width={thumb.width}
                              height={thumb.height}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          )}
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                to={productPath(product.id)}
                                onClick={closeDrawer}
                                className="block truncate font-display text-lg text-ink transition-colors hover:text-plum"
                              >
                                {product.name}
                              </Link>
                              <p className="text-xs text-ink-soft">
                                {product.volume} · {formatPrice(product.price)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(product.id)}
                              aria-label={`Remove ${product.name} from bag`}
                              className="cursor-pointer p-1 text-ink-soft transition-colors hover:text-ink"
                            >
                              <Trash2 size={15} aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex h-8 items-center border border-wisteria bg-white">
                              <button
                                type="button"
                                onClick={() => setQuantity(product.id, quantity - 1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="inline-flex h-full w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-mist"
                              >
                                <Minus size={12} aria-hidden="true" />
                              </button>
                              <span
                                aria-label={`Quantity ${quantity}`}
                                className="min-w-7 text-center text-xs font-medium text-ink"
                              >
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQuantity(product.id, quantity + 1)}
                                disabled={quantity >= maxAllowed}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="inline-flex h-full w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-mist disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <Plus size={12} aria-hidden="true" />
                              </button>
                            </div>

                            <span className="text-sm font-medium text-ink">
                              {formatPrice(lineSubtotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>

                {/* Footer */}
                <div className="border-t border-wisteria/70 bg-white px-6 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.16em] text-ink-soft">
                      Subtotal
                    </span>
                    <span className="font-sans text-lg font-medium text-ink">
                      {formatPrice(pricing.subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    Demo coupons and shipping estimates are calculated in your bag.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <Button
                      to={ROUTES.cart}
                      variant="secondary"
                      size="sm"
                      onClick={closeDrawer}
                      className="h-11 px-3 text-xs uppercase tracking-[0.12em]"
                    >
                      View Bag
                    </Button>
                    <Button
                      to={ROUTES.checkout}
                      size="sm"
                      onClick={closeDrawer}
                      className="h-11 px-3 text-xs uppercase tracking-[0.12em]"
                    >
                      Checkout
                    </Button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
