// Pure cart logic: no React, no browser APIs. Easy to test and reuse.
// The cart stores only { productId, quantity }. Names and prices are looked up
// from the product service, so stored cart state never holds stale prices.
export const MAX_QUANTITY = 10

export const initialCartState = { items: [] }

const clamp = (n, max = MAX_QUANTITY) => Math.min(max, Math.max(1, Math.floor(n)))

export function sanitizeCart(raw, resolveMaxQty) {
  if (!raw || !Array.isArray(raw.items)) return initialCartState

  const merged = new Map()
  for (const entry of raw.items) {
    if (
      !entry ||
      typeof entry.productId !== 'string' ||
      !entry.productId.trim() ||
      !Number.isFinite(entry.quantity) ||
      entry.quantity < 1
    ) {
      continue
    }

    const maxAllowed = resolveMaxQty
      ? resolveMaxQty(entry.productId)
      : MAX_QUANTITY

    if (!Number.isFinite(maxAllowed) || maxAllowed < 1) {
      continue
    }

    const cap = Math.min(MAX_QUANTITY, Math.floor(maxAllowed))
    const prevQty = merged.get(entry.productId) ?? 0
    merged.set(entry.productId, clamp(prevQty + entry.quantity, cap))
  }

  return {
    items: Array.from(merged.entries()).map(([productId, quantity]) => ({
      productId,
      quantity,
    })),
  }
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const cap = Math.min(MAX_QUANTITY, action.maxQuantity ?? MAX_QUANTITY)
      if (cap < 1) return state

      const qty = Math.max(1, Math.floor(action.quantity ?? 1))
      const existing = state.items.find((i) => i.productId === action.productId)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === action.productId
              ? { ...i, quantity: clamp(i.quantity + qty, cap) }
              : i,
          ),
        }
      }
      return {
        items: [...state.items, { productId: action.productId, quantity: clamp(qty, cap) }],
      }
    }
    case 'SET_QUANTITY': {
      const cap = Math.min(MAX_QUANTITY, action.maxQuantity ?? MAX_QUANTITY)
      if (!Number.isFinite(action.quantity) || action.quantity < 1 || cap < 1) {
        return { items: state.items.filter((i) => i.productId !== action.productId) }
      }
      return {
        items: state.items.map((i) =>
          i.productId === action.productId
            ? { ...i, quantity: clamp(action.quantity, cap) }
            : i,
        ),
      }
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.productId !== action.productId) }
    case 'CLEAR':
      return initialCartState
    default:
      return state
  }
}
