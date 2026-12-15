import { DEMO_COUPONS, SHIPPING_POLICY } from '@/config/site'

export function resolveDemoCoupon(rawCode) {
  if (!rawCode || typeof rawCode !== 'string') return null
  const normalized = rawCode.trim().toUpperCase()
  if (!normalized) return null
  return DEMO_COUPONS[normalized] ?? null
}

/**
 * Pure cart pricing calculation kept separate from stored cart items.
 * Evaluates free-shipping progress against post-discount merchandise subtotal
 * and guards against negative totals.
 */
export function calculateCartTotals(subtotal, coupon = null) {
  const safeSubtotal = Math.max(0, Math.round(Number(subtotal) || 0))
  const discountPercent = coupon?.percent ?? 0
  const rawDiscount = Math.round((safeSubtotal * discountPercent) / 100)
  const discount = Math.min(safeSubtotal, Math.max(0, rawDiscount))
  const discountedSubtotal = Math.max(0, safeSubtotal - discount)

  const qualifiesForFreeShipping =
    discountedSubtotal >= SHIPPING_POLICY.freeThreshold
  const shipping =
    discountedSubtotal === 0 || qualifiesForFreeShipping ? 0 : SHIPPING_POLICY.standardRate

  const remainingForFreeShipping = Math.max(
    0,
    SHIPPING_POLICY.freeThreshold - discountedSubtotal,
  )
  const freeShippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / SHIPPING_POLICY.freeThreshold) * 100),
  )

  const total = Math.max(0, discountedSubtotal + shipping)

  return {
    subtotal: safeSubtotal,
    discount,
    discountedSubtotal,
    shipping,
    total,
    qualifiesForFreeShipping,
    remainingForFreeShipping,
    freeShippingProgress,
  }
}
