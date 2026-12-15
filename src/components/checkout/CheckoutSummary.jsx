import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ShoppingBag } from 'lucide-react'
import { ROUTES } from '@/config/routes'
import { SHIPPING_POLICY } from '@/config/site'
import { formatPrice } from '@/utils/formatPrice'

function SummaryContent({ detailedItems, pricing, appliedCoupon }) {
  return (
    <div>
      <ul className="divide-y divide-wisteria/45">
        {detailedItems.map((item) => {
          const { product, quantity, lineSubtotal } = item
          const thumb = product.images[0]
          return (
            <li key={product.id} className="flex items-center gap-3.5 py-3.5 first:pt-0">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden border border-wisteria/60 bg-mist">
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
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg text-ink">{product.name}</p>
                <p className="text-xs text-ink-soft">
                  {product.volume} · Qty {quantity}
                </p>
              </div>

              <span className="text-sm font-medium text-ink">
                {formatPrice(lineSubtotal)}
              </span>
            </li>
          )
        })}
      </ul>

      <dl className="mt-4 space-y-2.5 border-t border-wisteria/60 pt-4 text-sm">
        <div className="flex items-center justify-between text-ink-soft">
          <dt>Subtotal</dt>
          <dd className="font-medium text-ink">{formatPrice(pricing.subtotal)}</dd>
        </div>

        {pricing.discount > 0 && appliedCoupon && (
          <div className="flex items-center justify-between text-plum">
            <dt>Discount ({appliedCoupon.code})</dt>
            <dd className="font-medium">−{formatPrice(pricing.discount)}</dd>
          </div>
        )}

        <div className="flex items-center justify-between text-ink-soft">
          <dt>Shipping (demo)</dt>
          <dd className="font-medium text-ink">
            {pricing.shipping === 0 ? 'Complimentary' : formatPrice(pricing.shipping)}
          </dd>
        </div>

        <div className="flex items-baseline justify-between border-t border-wisteria/60 pt-3.5 text-ink">
          <dt className="font-display text-2xl">Total</dt>
          <dd className="font-sans text-xl font-medium">{formatPrice(pricing.total)}</dd>
        </div>
      </dl>

      <p className="mt-4 text-[11px] leading-relaxed text-ink-soft">
        {SHIPPING_POLICY.demoNote}
      </p>
    </div>
  )
}

export default function CheckoutSummary({ detailedItems, itemCount, pricing, appliedCoupon }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <aside aria-label="Checkout order summary" className="lg:sticky lg:top-24">
      {/* Mobile collapsible summary */}
      <div className="border border-wisteria/70 bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left"
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink">
            <ShoppingBag size={15} aria-hidden="true" className="text-plum" />
            <span>
              {mobileOpen ? 'Hide order summary' : 'Show order summary'} ({itemCount})
            </span>
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
            <span>{formatPrice(pricing.total)}</span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`text-ink-soft transition-transform duration-200 ${
                mobileOpen ? 'rotate-180' : ''
              }`}
            />
          </span>
        </button>

        {mobileOpen && (
          <div className="border-t border-wisteria/50 px-4 py-4">
            <SummaryContent
              detailedItems={detailedItems}
              pricing={pricing}
              appliedCoupon={appliedCoupon}
            />
            <div className="mt-3 border-t border-wisteria/40 pt-3 text-right">
              <Link
                to={ROUTES.cart}
                className="text-xs text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
              >
                Edit shopping bag
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Desktop sticky summary */}
      <div className="hidden border border-wisteria/70 bg-white p-6 sm:p-8 lg:block">
        <div className="mb-5 flex items-baseline justify-between border-b border-wisteria/50 pb-4">
          <h2 className="font-display text-3xl text-ink">Order Summary</h2>
          <Link
            to={ROUTES.cart}
            className="text-xs text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
          >
            Edit bag ({itemCount})
          </Link>
        </div>

        <SummaryContent
          detailedItems={detailedItems}
          pricing={pricing}
          appliedCoupon={appliedCoupon}
        />
      </div>
    </aside>
  )
}
