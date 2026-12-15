import { useEffect, useMemo, useState } from 'react'
import { WishlistContext } from './WishlistContext'
import { STORAGE_KEYS } from '@/config/site'
import { readJSON, writeJSON } from '@/utils/storage'

const loadIds = () => {
  const saved = readJSON(STORAGE_KEYS.wishlist, [])
  if (!Array.isArray(saved)) return []
  return Array.from(new Set(saved.filter((id) => typeof id === 'string' && id.trim().length > 0)))
}

export default function WishlistProvider({ children }) {
  const [ids, setIds] = useState(loadIds)

  useEffect(() => {
    writeJSON(STORAGE_KEYS.wishlist, ids)
  }, [ids])

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      has: (productId) => ids.includes(productId),
      toggle: (productId) =>
        setIds((prev) =>
          prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
        ),
      clear: () => setIds([]),
    }),
    [ids],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
