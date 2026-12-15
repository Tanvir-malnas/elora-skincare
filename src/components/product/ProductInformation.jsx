import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Heart, ShoppingBag } from 'lucide-react'
import QuantitySelector from './QuantitySelector'
import ProductAccordion from './ProductAccordion'
import useCart from '@/hooks/useCart'
import useWishlist from '@/hooks/useWishlist'
import { MAX_QUANTITY } from '@/context/cartReducer'
import { ROUTES } from '@/config/routes'
import { getCategoryLabel, getConcernLabel } from '@/services/productService'
import { formatPrice } from '@/utils/formatPrice'

export default function ProductInformation({ product }) {
  const { items, addItem } = useCart()
  const { has, toggle } = useWishlist()
  const [quantity, setQuantity] = useState(1)
  const [addedFeedback, setAddedFeedback] = useState(null)
  const timerRef = useRef(null)

  const wishlisted = has(product.id)
  const inBagQty = items.find((item) => item.productId === product.id)?.quantity ?? 0
  const maxPerOrder = Math.min(product.stock, MAX_QUANTITY)
  const remainingAllowed = Math.max(0, maxPerOrder - inBagQty)
  const outOfStock = product.stock < 1
  const atBagLimit = !outOfStock && remainingAllowed === 0

  const hasValidDiscount = Boolean(product.originalPrice && product.originalPrice > product.price)
  const discountPercent = hasValidDiscount
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const effectiveQuantity = remainingAllowed > 0 ? Math.min(quantity, remainingAllowed) : 1

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleAddToBag = () => {
    if (outOfStock || atBagLimit) return
    const qtyToAdd = Math.min(effectiveQuantity, remainingAllowed)
    if (qtyToAdd < 1) return

    addItem(product.id, qtyToAdd)
    setAddedFeedback(`Added ${qtyToAdd} × ${product.name} to your bag.`)
    setQuantity(1)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setAddedFeedback(null), 3200)
  }

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-plum">
        <Link
          to={`${ROUTES.shop}?category=${product.category}`}
          className="transition-colors hover:text-plum-deep"
        >
          {getCategoryLabel(product.category)}
        </Link>
        <span aria-hidden="true" className="text-wisteria">
          ·
        </span>
        <span className="text-ink-soft">{product.volume}</span>
      </div>

      <h1 className="mt-3 font-display text-4xl leading-[1.06] text-ink sm:text-5xl">
        {product.name}
      </h1>

      <p className="mt-2 font-display text-xl italic text-ink-soft">{product.subtitle}</p>

      {/* Pricing */}
      <div className="mt-6 flex flex-wrap items-baseline gap-3">
        <span className="font-sans text-2xl font-medium text-ink">
          {formatPrice(product.price)}
        </span>
        {hasValidDiscount && (
          <>
            <span className="text-base text-ink-soft line-through">
              {formatPrice(product.originalPrice)}
            </span>
            {discountPercent > 0 && (
              <span className="border border-wisteria bg-lilac/60 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                Save {discountPercent}%
              </span>
            )}
          </>
        )}
      </div>

      {/* Stock availability indicator */}
      <p className="mt-3 text-xs uppercase tracking-[0.14em] text-ink-soft">
        {outOfStock ? (
          <span className="font-medium text-ink">Currently out of stock</span>
        ) : product.stock <= 5 ? (
          <span className="font-medium text-plum">
            Low stock · Only {product.stock} left
          </span>
        ) : (
          <span>In stock · {product.stock} available</span>
        )}
        {inBagQty > 0 && <span> · {inBagQty} in your bag</span>}
      </p>

      <p className="mt-6 text-sm leading-relaxed text-ink-soft sm:text-base">
        {product.description}
      </p>

      {/* Skin concerns tags */}
      {product.concerns.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] uppercase tracking-[0.14em] text-ink-soft">
            Concerns:
          </span>
          {product.concerns.map((concern) => (
            <Link
              key={concern}
              to={`${ROUTES.shop}?concern=${concern}`}
              className="rounded-sm border border-wisteria/70 bg-white px-2.5 py-1 text-xs text-ink-soft transition-colors hover:border-plum hover:text-plum"
            >
              {getConcernLabel(concern)}
            </Link>
          ))}
        </div>
      )}

      {/* Purchase controls */}
      <div className="mt-8 space-y-3 border-y border-wisteria/60 py-6">
        <div className="grid grid-cols-[1fr_auto] items-stretch gap-3 sm:flex">
          <div className="justify-self-start">
            <QuantitySelector
              value={effectiveQuantity}
              min={1}
              max={Math.max(1, remainingAllowed)}
              disabled={outOfStock || atBagLimit}
              onChange={setQuantity}
            />
          </div>

          <button
            type="button"
            onClick={handleAddToBag}
            disabled={outOfStock || atBagLimit}
            className="col-span-2 row-start-2 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-plum px-6 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-plum-deep disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto sm:flex-1"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span>
              {outOfStock
                ? 'Out of stock'
                : atBagLimit
                  ? `Max in bag (${inBagQty})`
                  : 'Add to bag'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggle(product.id)}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className="col-start-2 row-start-1 inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-wisteria bg-white text-ink transition-colors hover:border-plum hover:text-plum"
          >
            <motion.span
              key={wishlisted ? 'saved' : 'unsaved'}
              initial={{ scale: 0.78 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className="inline-flex"
            >
              <Heart
                size={18}
                aria-hidden="true"
                className={wishlisted ? 'fill-plum text-plum' : 'text-ink'}
              />
            </motion.span>
          </button>
        </div>

        {atBagLimit && (
          <p className="text-xs text-ink-soft">
            Maximum per-order bag limit ({maxPerOrder}) reached for this item.
          </p>
        )}

        {addedFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-2 border border-plum/40 bg-white px-4 py-3 text-xs text-ink"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <Check size={15} aria-hidden="true" className="text-plum" />
              {addedFeedback}
            </span>
            <Link
              to={ROUTES.cart}
              className="font-medium uppercase tracking-[0.12em] text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
            >
              View bag
            </Link>
          </div>
        )}
      </div>

      {/* Accordions */}
      <div className="mt-6">
        <ProductAccordion product={product} />
      </div>
    </div>
  )
}
