import { STORAGE_KEYS } from '@/config/site'
import { MAX_QUANTITY } from '@/context/cartReducer'
import { getProductByIdOrSlug } from '@/services/productService'
import { DELIVERY_OPTIONS, PAYMENT_OPTIONS } from '@/utils/checkoutValidation'
import { readJSON, writeJSON } from '@/utils/storage'

const MAX_STORED_DEMO_ORDERS = 10

export const ORDER_STATUS_STEPS = [
  'Order Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Delivered',
]

export function generateDemoOrderId() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5)
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6)
  return `ELR-${stamp}${rand}`
}

export function normalizeOrderStatus(status) {
  return ORDER_STATUS_STEPS.includes(status) ? status : ORDER_STATUS_STEPS[0]
}

export function getOrderTrackingSteps(order) {
  const currentStatus = normalizeOrderStatus(order?.status)
  const currentIndex = ORDER_STATUS_STEPS.indexOf(currentStatus)

  return ORDER_STATUS_STEPS.map((label, index) => ({
    label,
    stepNumber: index + 1,
    completed: index < currentIndex,
    current: index === currentIndex,
    upcoming: index > currentIndex,
  }))
}

/**
 * Builds an immutable, non-sensitive demo order snapshot.
 * Deliberately excludes personal contact details, shipping addresses, and payment credentials.
 */
export function createDemoOrderSnapshot({
  orderId = generateDemoOrderId(),
  detailedItems = [],
  pricing,
  appliedCoupon = null,
  deliveryMethod = 'standard',
  paymentMethod = 'cod',
  status = ORDER_STATUS_STEPS[0],
}) {
  if (!Array.isArray(detailedItems) || detailedItems.length === 0) {
    return { ok: false, error: 'Your shopping bag is empty.' }
  }

  for (const item of detailedItems) {
    if (!item?.product || item.product.stock < 1) {
      return { ok: false, error: 'One or more items in your bag are no longer available.' }
    }
    if (item.quantity < 1 || item.quantity > item.product.stock) {
      return {
        ok: false,
        error: `Requested quantity for ${item.product.name} exceeds available demo stock.`,
      }
    }
  }

  if (!pricing || pricing.total < 0) {
    return { ok: false, error: 'Order total could not be calculated.' }
  }

  const deliveryOption =
    DELIVERY_OPTIONS.find((opt) => opt.id === deliveryMethod) ?? DELIVERY_OPTIONS[0]
  const paymentOption =
    PAYMENT_OPTIONS.find((opt) => opt.id === paymentMethod) ?? PAYMENT_OPTIONS[0]

  const itemsSnapshot = detailedItems.map((item) =>
    Object.freeze({
      productId: item.product.id,
      name: item.product.name,
      volume: item.product.volume,
      quantity: item.quantity,
      unitPrice: item.product.price,
      lineSubtotal: item.lineSubtotal,
      imageSrc: item.product.images[0]?.src ?? '',
      imageAlt: item.product.images[0]?.alt ?? item.product.name,
    }),
  )

  const snapshot = Object.freeze({
    orderId,
    createdAt: new Date().toISOString(),
    status: normalizeOrderStatus(status),
    isDemoOrder: true,
    deliveryMethod: deliveryOption.id,
    deliveryLabel: deliveryOption.title,
    estimatedWindow: deliveryOption.window,
    paymentMethod: paymentOption.id,
    paymentLabel: paymentOption.title,
    items: Object.freeze(itemsSnapshot),
    pricing: Object.freeze({
      subtotal: pricing.subtotal,
      discount: pricing.discount,
      shipping: pricing.shipping,
      total: pricing.total,
      couponCode: appliedCoupon?.code ?? '',
    }),
  })

  return { ok: true, order: snapshot }
}

export function sortOrdersNewestFirst(orders) {
  return [...orders].sort((a, b) => {
    const timeA = Date.parse(a.createdAt) || 0
    const timeB = Date.parse(b.createdAt) || 0
    return timeB - timeA
  })
}

export function getDemoOrders() {
  const saved = readJSON(STORAGE_KEYS.demoOrders, [])
  if (!Array.isArray(saved)) return []

  const valid = saved
    .filter((order) => order && typeof order.orderId === 'string' && Array.isArray(order.items))
    .map((order) => ({
      ...order,
      status: normalizeOrderStatus(order.status),
    }))

  return sortOrdersNewestFirst(valid)
}

export function filterDemoOrders(orders, { query = '', status = 'all' } = {}) {
  const term = query.trim().toLowerCase()

  const filtered = orders.filter((order) => {
    const orderStatus = normalizeOrderStatus(order.status)
    if (status !== 'all' && orderStatus !== status) {
      return false
    }

    if (term) {
      const matchesId = order.orderId.toLowerCase().includes(term)
      const matchesItem = order.items.some((item) =>
        item.name?.toLowerCase().includes(term),
      )
      if (!matchesId && !matchesItem) return false
    }

    return true
  })

  return sortOrdersNewestFirst(filtered)
}

export function saveDemoOrder(snapshot) {
  if (!snapshot?.orderId) return []
  const existing = getDemoOrders()
  if (existing.some((order) => order.orderId === snapshot.orderId)) {
    return existing
  }
  const next = sortOrdersNewestFirst([snapshot, ...existing]).slice(0, MAX_STORED_DEMO_ORDERS)
  writeJSON(STORAGE_KEYS.demoOrders, next)
  return next
}

export function getDemoOrderById(orderId) {
  if (!orderId || typeof orderId !== 'string') return null
  return getDemoOrders().find((order) => order.orderId === orderId) ?? null
}

/**
 * Pure reorder planner: validates live availability, stock caps, and existing bag quantities
 * without ever mutating historical order snapshots.
 */
export function buildReorderPlan(
  order,
  currentCartItems = [],
  resolveProduct = getProductByIdOrSlug,
) {
  if (!order || !Array.isArray(order.items)) {
    return {
      itemsToAdd: [],
      partialItems: [],
      limitReachedItems: [],
      unavailableItems: [],
    }
  }

  const itemsToAdd = []
  const partialItems = []
  const limitReachedItems = []
  const unavailableItems = []

  for (const line of order.items) {
    const product = resolveProduct(line.productId)
    if (!product || product.stock < 1) {
      unavailableItems.push({
        productId: line.productId,
        name: line.name,
        reason: !product ? 'No longer available in catalogue' : 'Currently out of stock',
      })
      continue
    }

    const maxAllowed = Math.min(product.stock, MAX_QUANTITY)
    const inBag =
      currentCartItems.find((entry) => entry.productId === product.id)?.quantity ?? 0
    const remaining = Math.max(0, maxAllowed - inBag)

    if (remaining === 0) {
      limitReachedItems.push({
        productId: product.id,
        name: product.name,
        maxAllowed,
      })
      continue
    }

    const qtyToAdd = Math.min(line.quantity, remaining)
    itemsToAdd.push({
      productId: product.id,
      name: product.name,
      quantity: qtyToAdd,
      currentUnitPrice: product.price,
    })

    if (qtyToAdd < line.quantity) {
      partialItems.push({
        productId: product.id,
        name: product.name,
        addedQuantity: qtyToAdd,
        requestedQuantity: line.quantity,
      })
    }
  }

  return {
    itemsToAdd,
    partialItems,
    limitReachedItems,
    unavailableItems,
  }
}

export function formatReorderFeedback(plan) {
  const parts = []
  if (plan.itemsToAdd.length > 0) {
    const totalUnits = plan.itemsToAdd.reduce((sum, item) => sum + item.quantity, 0)
    parts.push(
      `Added ${totalUnits} ${totalUnits === 1 ? 'item' : 'items'} to your shopping bag at current pricing.`,
    )
  }
  if (plan.partialItems.length > 0) {
    parts.push(
      `Quantity capped by stock/order limit for: ${plan.partialItems.map((i) => i.name).join(', ')}.`,
    )
  }
  if (plan.limitReachedItems.length > 0) {
    parts.push(
      `Already at maximum bag limit for: ${plan.limitReachedItems.map((i) => i.name).join(', ')}.`,
    )
  }
  if (plan.unavailableItems.length > 0) {
    parts.push(
      `Unavailable: ${plan.unavailableItems.map((i) => i.name).join(', ')}.`,
    )
  }
  return parts.join(' ')
}
