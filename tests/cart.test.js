import test from 'node:test'
import assert from 'node:assert/strict'
import {
  MAX_QUANTITY,
  cartReducer,
  initialCartState,
  sanitizeCart,
} from '@/context/cartReducer'
import { calculateCartTotals, resolveDemoCoupon } from '@/utils/cartPricing'
import { SHIPPING_POLICY } from '@/config/site'

test('cartReducer merges quantities, clamps to stock/max, and removes at 0', () => {
  const s1 = cartReducer(initialCartState, {
    type: 'ADD',
    productId: 'elora-velvet-cleanser',
    quantity: 3,
    maxQuantity: 4,
  })
  assert.deepEqual(s1.items, [{ productId: 'elora-velvet-cleanser', quantity: 3 }])

  const s2 = cartReducer(s1, {
    type: 'ADD',
    productId: 'elora-velvet-cleanser',
    quantity: 5,
    maxQuantity: 4,
  })
  assert.deepEqual(s2.items, [{ productId: 'elora-velvet-cleanser', quantity: 4 }])

  const s3 = cartReducer(s2, {
    type: 'SET_QUANTITY',
    productId: 'elora-velvet-cleanser',
    quantity: 0,
    maxQuantity: 4,
  })
  assert.deepEqual(s3.items, [])
})

test('sanitizeCart safely handles corrupt localStorage data and merges duplicates', () => {
  assert.deepEqual(sanitizeCart(null), initialCartState)
  assert.deepEqual(sanitizeCart({ items: 'bad' }), initialCartState)

  const cleaned = sanitizeCart(
    {
      items: [
        { productId: 'a', quantity: 4 },
        { productId: 'a', quantity: 8 },
        { productId: 'out-of-stock', quantity: 2 },
        { productId: '', quantity: 1 },
        { productId: 'b', quantity: -3 },
        null,
      ],
    },
    (id) => (id === 'out-of-stock' ? 0 : 6),
  )

  assert.deepEqual(cleaned.items, [{ productId: 'a', quantity: 6 }])
  assert.equal(MAX_QUANTITY, 10)
})

test('resolveDemoCoupon validates ELORA10 and WELCOME15 case-insensitively', () => {
  assert.equal(resolveDemoCoupon('elora10')?.percent, 10)
  assert.equal(resolveDemoCoupon('  WELCOME15  ')?.percent, 15)
  assert.equal(resolveDemoCoupon(''), null)
  assert.equal(resolveDemoCoupon('FAKE50'), null)
})

test('calculateCartTotals computes discounts, INR shipping threshold, and non-negative totals', () => {
  const belowThreshold = calculateCartTotals(2000, resolveDemoCoupon('ELORA10'))
  assert.equal(belowThreshold.discount, 200)
  assert.equal(belowThreshold.discountedSubtotal, 1800)
  assert.equal(belowThreshold.shipping, SHIPPING_POLICY.standardRate)
  assert.equal(belowThreshold.total, 1800 + SHIPPING_POLICY.standardRate)
  assert.equal(belowThreshold.qualifiesForFreeShipping, false)

  // Post-discount subtotal must stay >= freeThreshold to qualify
  const dropsBelowAfterDiscount = calculateCartTotals(3100, resolveDemoCoupon('ELORA10'))
  assert.equal(dropsBelowAfterDiscount.discountedSubtotal, 2790)
  assert.equal(dropsBelowAfterDiscount.qualifiesForFreeShipping, false)
  assert.equal(dropsBelowAfterDiscount.shipping, SHIPPING_POLICY.standardRate)

  const qualifies = calculateCartTotals(3600, resolveDemoCoupon('WELCOME15'))
  assert.equal(qualifies.discountedSubtotal, 3060)
  assert.equal(qualifies.qualifiesForFreeShipping, true)
  assert.equal(qualifies.shipping, 0)
  assert.equal(qualifies.total, 3060)

  const empty = calculateCartTotals(-50, resolveDemoCoupon('WELCOME15'))
  assert.equal(empty.total, 0)
  assert.equal(empty.shipping, 0)
})
