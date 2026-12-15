import { useState } from 'react'
import { ArrowRight, Tag, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import { ROUTES } from '@/config/routes'
import { DEMO_COUPONS, SHIPPING_POLICY, SITE } from '@/config/site'
import { formatPrice } from '@/utils/formatPrice'

const COUPON_LIST = Object.values(DEMO_COUPONS)

export default function CartSummary({
  itemCount,
  pricing,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
}) {
  const [codeInput, setCodeInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [couponStatus, setCouponStatus] = useState('')

  const handleCouponSubmit = (event) => {
    event.preventDefault()
    const result = onApplyCoupon(codeInput)
    if (!result.ok) {
      setCouponError(result.error)
      setCouponStatus('')
      return
    }
    setCouponError('')
    setCouponStatus(`Applied ${result.coupon.code} (${result.coupon.percent}% off).`)
    setCodeInput('')
  }

  return (
    <aside
      aria-label="Order summary"
      className="border border-wisteria/70 bg-white p-6 sm:p-8 lg:sticky lg:top-24"
    >
      <h2 className="font-display text-3xl text-ink">Order Summary</h2>
      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink-soft">
        {itemCount} {itemCount === 1 ? 'item' : 'items'} in bag
      </p>

      {/* Coupon form */}
      <form noValidate onSubmit={handleCouponSubmit} className="mt-6 border-y border-wisteria/50 py-5">
        <label
          htmlFor="cart-coupon-input"
          className="block font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink"
        >
          Demo Promo Code
        </label>

        <div className="mt-2.5 flex gap-2">
          <input
            id="cart-coupon-input"
            type="text"
            value={codeInput}
            onChange={(e) => {
              setCodeInput(e.target.value)
              if (couponError) setCouponError('')
            }}
            placeholder="ELORA10 or WELCOME15"
            aria-invalid={Boolean(couponError)}
            aria-describedby={couponError ? 'coupon-error' : 'coupon-hint'}
            className="h-10 min-w-0 flex-1 rounded-sm border border-wisteria bg-mist/40 px-3 text-xs uppercase tracking-wider text-ink placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-soft/75 focus:border-plum focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="h-10 cursor-pointer rounded-sm border border-plum px-4 text-xs font-medium uppercase tracking-[0.14em] text-plum transition-colors hover:bg-plum hover:text-white"
          >
            Apply
          </button>
        </div>

        {couponError && (
          <p id="coupon-error" role="alert" className="mt-2 text-xs font-medium text-ink">
            {couponError}
          </p>
        )}

        {couponStatus && !couponError && (
          <p role="status" aria-live="polite" className="mt-2 text-xs text-plum">
            {couponStatus}
          </p>
        )}

        <p id="coupon-hint" className="mt-2 text-[11px] text-ink-soft">
          Demo codes:{' '}
          {COUPON_LIST.map((coupon, index) => (
            <span key={coupon.code}>
              {index > 0 ? ' or ' : ''}
              <span className="font-medium text-ink">{coupon.code}</span> ({coupon.percent}%)
            </span>
          ))}
          . One code per order.
        </p>

        {appliedCoupon && (
          <div className="mt-3 flex items-center justify-between border border-wisteria/70 bg-mist/70 px-3 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink">
              <Tag size={13} aria-hidden="true" className="text-plum" />
              {appliedCoupon.code} · {appliedCoupon.percent}% off
            </span>
            <button
              type="button"
              onClick={() => {
                onRemoveCoupon()
                setCouponStatus('')
              }}
              aria-label={`Remove coupon ${appliedCoupon.code}`}
              className="cursor-pointer p-0.5 text-ink-soft transition-colors hover:text-ink"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        )}
      </form>

      {/* Totals */}
      <dl className="mt-5 space-y-3 text-sm">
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
          <dt>Estimated shipping (demo)</dt>
          <dd className="font-medium text-ink">
            {pricing.shipping === 0 ? 'Complimentary' : formatPrice(pricing.shipping)}
          </dd>
        </div>

        <div className="flex items-baseline justify-between border-t border-wisteria/60 pt-4 text-ink">
          <dt className="font-display text-2xl">Estimated Total</dt>
          <dd className="font-sans text-xl font-medium">{formatPrice(pricing.total)}</dd>
        </div>
      </dl>

      <div className="mt-6 space-y-3">
        <Button to={ROUTES.checkout} className="w-full">
          <span>Proceed to Checkout</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>

        <Button to={ROUTES.shop} variant="secondary" className="w-full">
          Continue Shopping
        </Button>
      </div>

      <p className="mt-5 text-[11px] leading-relaxed text-ink-soft">
        {SHIPPING_POLICY.demoNote} {SITE.demoNotice}
      </p>
    </aside>
  )
}
