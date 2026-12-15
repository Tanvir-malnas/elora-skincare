import test from 'node:test'
import assert from 'node:assert/strict'

const memStore = new Map()
globalThis.window = {
  localStorage: {
    getItem: (k) => (memStore.has(k) ? memStore.get(k) : null),
    setItem: (k, v) => memStore.set(k, String(v)),
    removeItem: (k) => memStore.delete(k),
  },
}

const {
  normalizeIndianMobile,
  validateShippingStep,
  validateDeliveryPaymentStep,
} = await import('@/utils/checkoutValidation')
const { calculateCartTotals, resolveDemoCoupon } = await import('@/utils/cartPricing')
const {
  createDemoOrderSnapshot,
  saveDemoOrder,
  getDemoOrders,
  getDemoOrderById,
  filterDemoOrders,
  getOrderTrackingSteps,
  buildReorderPlan,
} = await import('@/services/orderService')

test('validateShippingStep validates Indian mobile, PIN code, email, and firstInvalidField', () => {
  assert.equal(normalizeIndianMobile('+91 98765-43210'), '9876543210')

  const invalid = validateShippingStep({
    fullName: 'A',
    email: 'invalid',
    mobile: '12345',
    address1: '12',
    city: '',
    state: '',
    pinCode: '00001',
  })
  assert.equal(invalid.isValid, false)
  assert.equal(invalid.firstInvalidField, 'fullName')
  assert.ok(invalid.errors.email)
  assert.ok(invalid.errors.mobile)
  assert.ok(invalid.errors.pinCode)

  const valid = validateShippingStep({
    fullName: 'Ananya Rao',
    email: 'ananya@example.com',
    mobile: '+91 9876543210',
    address1: '14 Marine Drive, Churchgate',
    city: 'Mumbai',
    state: 'Maharashtra',
    pinCode: '400020',
  })
  assert.equal(valid.isValid, true)
  assert.equal(validateDeliveryPaymentStep({ deliveryMethod: 'standard', paymentMethod: 'upi' }).isValid, true)
  assert.equal(validateDeliveryPaymentStep({ deliveryMethod: 'bad', paymentMethod: 'cod' }).isValid, false)
})

test('orderService handles empty state, corrupt localStorage, sorting, duplicates, and historical prices', () => {
  memStore.clear()
  assert.deepEqual(getDemoOrders(), [])
  assert.equal(getDemoOrderById('ELR-MISSING'), null)

  // Corrupt JSON in localStorage falls back safely
  memStore.set('elora.demoOrders.v1', '{broken-json')
  assert.deepEqual(getDemoOrders(), [])

  const olderHistorical = {
    orderId: 'ELR-OLD100',
    createdAt: '2026-11-15T10:00:00.000Z',
    status: 'Delivered',
    isDemoOrder: true,
    deliveryLabel: 'Standard Delivery (Demo)',
    estimatedWindow: '3–5 business days',
    paymentLabel: 'Demo Cash on Delivery',
    items: [
      {
        productId: 'elora-velvet-cleanser',
        name: 'Velvet Oat Cleanser',
        volume: '150 ml',
        quantity: 2,
        unitPrice: 1100, // historical unit price
        lineSubtotal: 2200,
      },
    ],
    pricing: { subtotal: 2200, discount: 0, shipping: 149, total: 2349, couponCode: '' },
  }

  const coupon = resolveDemoCoupon('ELORA10')
  const created = createDemoOrderSnapshot({
    orderId: 'ELR-NEW200',
    detailedItems: [
      {
        productId: 'elora-peptide-serum',
        quantity: 2,
        maxAllowed: 10,
        lineSubtotal: 4900,
        product: {
          id: 'elora-peptide-serum',
          name: 'Wisteria Peptide Serum',
          volume: '30 ml',
          price: 2450,
          stock: 19,
          images: [{ src: '/mock/serum.webp', alt: 'Serum' }],
        },
      },
    ],
    pricing: calculateCartTotals(4900, coupon),
    appliedCoupon: coupon,
    paymentMethod: 'upi',
  })

  assert.equal(created.ok, true)
  assert.equal(created.order.status, 'Order Confirmed')
  assert.equal(Object.isFrozen(created.order), true)
  assert.equal('fullName' in created.order, false)
  assert.equal('address1' in created.order, false)

  saveDemoOrder(olderHistorical)
  saveDemoOrder(created.order)
  saveDemoOrder(created.order) // duplicate orderId prevented

  const orders = getDemoOrders()
  assert.equal(orders.length, 2)
  assert.equal(orders[0].orderId, 'ELR-NEW200')
  assert.equal(orders[1].orderId, 'ELR-OLD100')
  assert.equal(getDemoOrderById('ELR-OLD100')?.items[0].unitPrice, 1100)

  assert.equal(filterDemoOrders(orders, { query: 'OLD100' }).length, 1)
  assert.equal(filterDemoOrders(orders, { status: 'Order Confirmed' }).length, 1)

  const timeline = getOrderTrackingSteps(created.order)
  assert.equal(timeline[0].label, 'Order Confirmed')
  assert.equal(timeline[0].current, true)
})

test('createDemoOrderSnapshot rejects empty carts and over-stock quantities', () => {
  assert.equal(
    createDemoOrderSnapshot({ detailedItems: [], pricing: calculateCartTotals(0) }).ok,
    false,
  )
  assert.equal(
    createDemoOrderSnapshot({
      detailedItems: [
        {
          productId: 'elora-peptide-serum',
          quantity: 50,
          product: { id: 'elora-peptide-serum', name: 'Wisteria Peptide Serum', price: 2450, stock: 10, images: [] },
        },
      ],
      pricing: calculateCartTotals(50 * 2450),
    }).ok,
    false,
  )
})

test('buildReorderPlan enforces stock limits, handles unavailable items, and preserves historical order', () => {
  const historicalOrder = {
    orderId: 'ELR-HIST',
    items: [
      { productId: 'elora-velvet-cleanser', name: 'Velvet Oat Cleanser', quantity: 4, unitPrice: 1100 },
      { productId: 'elora-retired', name: 'Retired Elixir', quantity: 1, unitPrice: 1800 },
      { productId: 'elora-soldout', name: 'Sold Out Mist', quantity: 1, unitPrice: 950 },
    ],
  }

  const mockCatalogue = {
    'elora-velvet-cleanser': { id: 'elora-velvet-cleanser', name: 'Velvet Oat Cleanser', price: 1450, stock: 5 },
    'elora-soldout': { id: 'elora-soldout', name: 'Sold Out Mist', price: 950, stock: 0 },
  }

  const plan = buildReorderPlan(
    historicalOrder,
    [{ productId: 'elora-velvet-cleanser', quantity: 3 }],
    (id) => mockCatalogue[id] ?? null,
  )

  assert.equal(plan.itemsToAdd.length, 1)
  assert.equal(plan.itemsToAdd[0].quantity, 2)
  assert.equal(plan.itemsToAdd[0].currentUnitPrice, 1450)
  assert.equal(plan.partialItems.length, 1)
  assert.equal(plan.unavailableItems.length, 2)
  assert.equal(historicalOrder.items[0].unitPrice, 1100)
})
