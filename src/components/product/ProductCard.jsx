import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Heart, ShoppingBag } from 'lucide-react'
import useCart from '@/hooks/useCart'
import useWishlist from '@/hooks/useWishlist'
import { MAX_QUANTITY } from '@/context/cartReducer'
import { productPath } from '@/config/routes'
import { getCategoryLabel } from '@/services/productService'
import { formatPrice } from '@/utils/formatPrice'

export default function ProductCard({ product, showStockStatus = false }) {
  const { items, addItem } = useCart()
  const { has, toggle } = useWishlist()
  const [justAdded, setJustAdded] = useState(false)
  const timerRef = useRef(null)

  const wishlisted = has(product.id)
  const primaryImage = product.images[0]
  const detailUrl = productPath(product.id)
  const inBagQty = items.find((item) => item.productId === product.id)?.quantity ?? 0
  const maxAllowed = Math.min(product.stock, MAX_QUANTITY)
  const outOfStock = product.stock < 1
  const atMaxLimit = !outOfStock && inBagQty >= maxAllowed

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleAddToCart = () => {
    if (outOfStock || atMaxLimit) return
    addItem(product.id, 1)
    setJustAdded(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setJustAdded(false), 1600)
  }

  return (
    <article className="group flex h-full flex-col border border-wisteria/75 bg-white transition-colors duration-300 hover:border-plum/70">
      {/* Image frame with fixed 4:5 ratio to prevent CLS */}
      <div className="relative aspect-[4/5] overflow-hidden border-b border-wisteria/35 bg-mist">
        <Link
          to={detailUrl}
          aria-label={`View ${product.name}`}
          className="block h-full w-full focus-visible:outline-offset-[-3px]"
        >
          {primaryImage && (
            <img
              src={primaryImage.src}
              alt={primaryImage.alt}
              width={primaryImage.width}
              height={primaryImage.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          )}
        </Link>

        {/* Subtle editorial badge */}
        {(product.isNewArrival || product.isBestseller) && (
          <span className="pointer-events-none absolute left-3 top-3 border border-wisteria/60 bg-mist/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-ink backdrop-blur-xs">
            {product.isNewArrival ? 'New Arrival' : 'Bestseller'}
          </span>
        )}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-wisteria/50 bg-white/90 text-ink backdrop-blur-xs transition-colors hover:border-plum hover:text-plum"
        >
          <motion.span
            key={wishlisted ? 'saved' : 'unsaved'}
            initial={{ scale: 0.75 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            className="inline-flex"
          >
            <Heart
              size={16}
              aria-hidden="true"
              className={wishlisted ? 'fill-plum text-plum' : 'text-ink'}
            />
          </motion.span>
        </button>
      </div>

      {/* Product metadata */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-5 lg:p-6">
        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.12em] text-ink-soft sm:text-[11px] sm:tracking-[0.14em]">
          <span className="truncate">{getCategoryLabel(product.category)}</span>
          <span className="shrink-0">{product.volume}</span>
        </div>

        <h3 className="mt-2 font-display text-lg leading-snug text-ink sm:text-2xl">
          <Link
            to={detailUrl}
            className="transition-colors hover:text-plum"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-2 text-xs text-ink-soft sm:text-sm">{product.subtitle}</p>

        {showStockStatus && (
          <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-plum">
            {outOfStock
              ? 'Out of stock'
              : product.stock <= 5
                ? `Low stock · ${product.stock} left`
                : `In stock · ${product.stock} available`}
          </p>
        )}

        <div className="mt-auto pt-4 sm:pt-5">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-sans text-sm font-medium text-ink sm:text-base">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-ink-soft line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={outOfStock || atMaxLimit}
            className={`mt-3.5 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm border px-2.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 sm:mt-4 sm:h-11 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.14em] ${
              justAdded
                ? 'border-ink bg-ink text-white'
                : 'border-plum bg-transparent text-plum hover:bg-plum hover:text-white'
            }`}
          >
            {outOfStock ? (
              <span>Out of stock</span>
            ) : atMaxLimit ? (
              <span>Max in bag ({inBagQty})</span>
            ) : justAdded ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>Added to bag</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} aria-hidden="true" />
                <span>Add to bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
