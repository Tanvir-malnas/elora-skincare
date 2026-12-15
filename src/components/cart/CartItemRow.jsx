import { Link } from 'react-router-dom'
import { Heart, Trash2 } from 'lucide-react'
import QuantitySelector from '@/components/product/QuantitySelector'
import { productPath } from '@/config/routes'
import { getCategoryLabel } from '@/services/productService'
import { formatPrice } from '@/utils/formatPrice'

export default function CartItemRow({
  item,
  inWishlist,
  onQuantityChange,
  onRemove,
  onMoveToWishlist,
}) {
  const { product, quantity, maxAllowed, lineSubtotal } = item
  const primaryImage = product.images[0]
  const detailUrl = productPath(product.id)

  return (
    <article className="flex flex-col gap-5 border border-wisteria/70 bg-white p-4 sm:flex-row sm:p-6">
      <Link
        to={detailUrl}
        className="aspect-[4/5] w-28 shrink-0 overflow-hidden border border-wisteria/50 bg-mist sm:w-32"
      >
        {primaryImage && (
          <img
            src={primaryImage.src}
            alt={primaryImage.alt}
            width={primaryImage.width}
            height={primaryImage.height}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                {getCategoryLabel(product.category)} · {product.volume}
              </p>
              <h2 className="mt-1 font-display text-2xl leading-snug text-ink">
                <Link to={detailUrl} className="transition-colors hover:text-plum">
                  {product.name}
                </Link>
              </h2>
              <p className="mt-0.5 text-sm text-ink-soft">{product.subtitle}</p>
            </div>

            <div className="text-right">
              <p className="font-sans text-base font-medium text-ink">
                {formatPrice(lineSubtotal)}
              </p>
              <p className="mt-0.5 text-xs text-ink-soft">
                {formatPrice(product.price)} each
              </p>
            </div>
          </div>

          <p className="mt-2.5 text-xs text-ink-soft">
            {quantity >= maxAllowed
              ? `Limit reached (${maxAllowed} max per order · ${product.stock} in stock)`
              : `In stock · ${product.stock} available`}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-wisteria/40 pt-4">
          <QuantitySelector
            value={quantity}
            min={1}
            max={maxAllowed}
            onChange={(nextQty) => onQuantityChange(product.id, nextQty)}
          />

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => onMoveToWishlist(product)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:text-plum hover:decoration-plum"
            >
              <Heart
                size={14}
                aria-hidden="true"
                className={inWishlist ? 'fill-plum text-plum' : ''}
              />
              <span>{inWishlist ? 'Saved in wishlist · Remove from bag' : 'Move to wishlist'}</span>
            </button>

            <button
              type="button"
              onClick={() => onRemove(product)}
              aria-label={`Remove ${product.name} from bag`}
              className="inline-flex cursor-pointer items-center gap-1.5 text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              <Trash2 size={14} aria-hidden="true" />
              <span>Remove</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
