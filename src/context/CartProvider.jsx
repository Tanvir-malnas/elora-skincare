import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { CartContext } from './CartContext'
import { MAX_QUANTITY, cartReducer, initialCartState, sanitizeCart } from './cartReducer'
import { DEMO_COUPONS, STORAGE_KEYS } from '@/config/site'
import { getProductByIdOrSlug } from '@/services/productService'
import { calculateCartTotals, resolveDemoCoupon } from '@/utils/cartPricing'
import { readJSON, writeJSON } from '@/utils/storage'

function resolveMaxQty(productId) {
  const product = getProductByIdOrSlug(productId)
  if (!product || product.stock < 1) return 0
  return Math.min(product.stock, MAX_QUANTITY)
}

function loadInitialCoupon() {
  const saved = readJSON(STORAGE_KEYS.coupon, '')
  const resolved = resolveDemoCoupon(saved)
  return resolved ? resolved.code : ''
}

export default function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState, () =>
    sanitizeCart(readJSON(STORAGE_KEYS.cart, initialCartState), resolveMaxQty),
  )
  const [couponCode, setCouponCode] = useState(loadInitialCoupon)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    writeJSON(STORAGE_KEYS.cart, state)
  }, [state])

  useEffect(() => {
    writeJSON(STORAGE_KEYS.coupon, couponCode)
  }, [couponCode])

  const addItem = useCallback((productId, quantity = 1) => {
    const maxQuantity = resolveMaxQty(productId)
    if (maxQuantity < 1) return
    dispatch({ type: 'ADD', productId, quantity, maxQuantity })
  }, [])

  const setQuantity = useCallback((productId, quantity) => {
    const maxQuantity = resolveMaxQty(productId)
    dispatch({ type: 'SET_QUANTITY', productId, quantity, maxQuantity })
  }, [])

  const removeItem = useCallback((productId) => {
    dispatch({ type: 'REMOVE', productId })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
    setCouponCode('')
  }, [])

  const applyCoupon = useCallback((rawCode) => {
    const trimmed = typeof rawCode === 'string' ? rawCode.trim() : ''
    if (!trimmed) {
      return { ok: false, error: 'Please enter a demo coupon code.' }
    }
    const matched = resolveDemoCoupon(trimmed)
    if (!matched) {
      const available = Object.values(DEMO_COUPONS)
        .map((c) => `${c.code} (${c.percent}%)`)
        .join(' or ')
      return {
        ok: false,
        error: `Code not recognised. Try ${available}.`,
      }
    }
    setCouponCode(matched.code)
    return { ok: true, coupon: matched }
  }, [])

  const removeCoupon = useCallback(() => {
    setCouponCode('')
  }, [])

  const openDrawer = useCallback(() => setDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const detailedItems = useMemo(() => {
    return state.items
      .map((entry) => {
        const product = getProductByIdOrSlug(entry.productId)
        if (!product || product.stock < 1) return null
        const maxAllowed = Math.min(product.stock, MAX_QUANTITY)
        const clampedQty = Math.min(entry.quantity, maxAllowed)
        return {
          productId: product.id,
          quantity: clampedQty,
          maxAllowed,
          product,
          lineSubtotal: product.price * clampedQty,
        }
      })
      .filter(Boolean)
  }, [state.items])

  const appliedCoupon = useMemo(() => {
    if (detailedItems.length === 0) return null
    return resolveDemoCoupon(couponCode)
  }, [couponCode, detailedItems.length])

  const pricing = useMemo(() => {
    const subtotal = detailedItems.reduce((sum, item) => sum + item.lineSubtotal, 0)
    return calculateCartTotals(subtotal, appliedCoupon)
  }, [appliedCoupon, detailedItems])

  const itemCount = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.quantity, 0),
    [detailedItems],
  )

  const value = useMemo(
    () => ({
      items: state.items,
      itemCount,
      detailedItems,
      appliedCoupon,
      couponCode: appliedCoupon?.code ?? '',
      pricing,
      drawerOpen,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      applyCoupon,
      removeCoupon,
      openDrawer,
      closeDrawer,
    }),
    [
      addItem,
      appliedCoupon,
      clearCart,
      closeDrawer,
      detailedItems,
      drawerOpen,
      itemCount,
      openDrawer,
      pricing,
      removeCoupon,
      removeItem,
      setQuantity,
      state.items,
      applyCoupon,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
