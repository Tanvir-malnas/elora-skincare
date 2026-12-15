import { useCallback, useEffect, useMemo, useState } from 'react'
import { STORAGE_KEYS } from '@/config/site'
import { getProductByIdOrSlug } from '@/services/productService'
import { readJSON, writeJSON } from '@/utils/storage'

const MAX_RECENT = 4

function loadRecentIds() {
  const saved = readJSON(STORAGE_KEYS.recentlyViewed, [])
  if (!Array.isArray(saved)) return []
  return saved.filter((id) => typeof id === 'string' && getProductByIdOrSlug(id) !== null)
}

export default function useRecentlyViewed(excludeProductId = null) {
  const [ids, setIds] = useState(loadRecentIds)

  useEffect(() => {
    writeJSON(STORAGE_KEYS.recentlyViewed, ids)
  }, [ids])

  const recordView = useCallback((productId) => {
    if (!productId || !getProductByIdOrSlug(productId)) return
    setIds((prev) => {
      const filtered = prev.filter((id) => id !== productId)
      const next = [productId, ...filtered].slice(0, MAX_RECENT + 1)
      if (next.length === prev.length && next.every((val, i) => val === prev[i])) {
        return prev
      }
      return next
    })
  }, [])

  const products = useMemo(() => {
    return ids
      .filter((id) => id !== excludeProductId)
      .slice(0, MAX_RECENT)
      .map((id) => getProductByIdOrSlug(id))
      .filter(Boolean)
  }, [excludeProductId, ids])

  return { products, recordView }
}
