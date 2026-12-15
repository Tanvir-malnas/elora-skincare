import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  VALID_CATEGORIES,
  VALID_CONCERNS,
  VALID_SORTS,
  getCategoryLabel,
  getConcernLabel,
} from '@/services/productService'
import { formatPrice } from '@/utils/formatPrice'

function parseList(params, key, validSet) {
  const rawValues = params.getAll(key).flatMap((v) => v.split(','))
  const seen = new Set()
  const result = []
  for (const raw of rawValues) {
    const clean = raw.trim().toLowerCase()
    if (clean && validSet.has(clean) && !seen.has(clean)) {
      seen.add(clean)
      result.push(clean)
    }
  }
  return result
}

function parsePrice(raw) {
  if (raw === null || raw.trim() === '') return null
  const num = Number(raw)
  if (!Number.isFinite(num) || num < 0) return null
  return Math.floor(num)
}

export default function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo(() => {
    const q = searchParams.get('q') ?? ''
    const categories = parseList(searchParams, 'category', VALID_CATEGORIES)
    const concerns = parseList(searchParams, 'concern', VALID_CONCERNS)
    let minPrice = parsePrice(searchParams.get('minPrice'))
    let maxPrice = parsePrice(searchParams.get('maxPrice'))
    if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
      ;[minPrice, maxPrice] = [maxPrice, minPrice]
    }
    const rawInStock = searchParams.get('inStock')
    const inStockOnly = rawInStock === 'true' || rawInStock === '1'
    const rawSort = searchParams.get('sort') ?? 'featured'
    const sort = VALID_SORTS.has(rawSort) ? rawSort : 'featured'

    return { q, categories, concerns, minPrice, maxPrice, inStockOnly, sort }
  }, [searchParams])

  const updateParams = useCallback(
    (mutate, options = {}) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          mutate(next)
          return next
        },
        options,
      )
    },
    [setSearchParams],
  )

  const toggleCategory = useCallback(
    (slug) => {
      if (!VALID_CATEGORIES.has(slug)) return
      updateParams((next) => {
        const current = parseList(next, 'category', VALID_CATEGORIES)
        const updated = current.includes(slug)
          ? current.filter((item) => item !== slug)
          : [...current, slug]
        if (updated.length > 0) {
          next.set('category', updated.join(','))
        } else {
          next.delete('category')
        }
      })
    },
    [updateParams],
  )

  const toggleConcern = useCallback(
    (slug) => {
      if (!VALID_CONCERNS.has(slug)) return
      updateParams((next) => {
        const current = parseList(next, 'concern', VALID_CONCERNS)
        const updated = current.includes(slug)
          ? current.filter((item) => item !== slug)
          : [...current, slug]
        if (updated.length > 0) {
          next.set('concern', updated.join(','))
        } else {
          next.delete('concern')
        }
      })
    },
    [updateParams],
  )

  const setPriceRange = useCallback(
    (min, max) => {
      updateParams((next) => {
        const cleanMin = parsePrice(min === null || min === undefined ? '' : String(min))
        const cleanMax = parsePrice(max === null || max === undefined ? '' : String(max))
        if (cleanMin !== null) next.set('minPrice', String(cleanMin))
        else next.delete('minPrice')
        if (cleanMax !== null) next.set('maxPrice', String(cleanMax))
        else next.delete('maxPrice')
      })
    },
    [updateParams],
  )

  const setInStockOnly = useCallback(
    (enabled) => {
      updateParams((next) => {
        if (enabled) next.set('inStock', 'true')
        else next.delete('inStock')
      })
    },
    [updateParams],
  )

  const setQuery = useCallback(
    (value) => {
      updateParams(
        (next) => {
          if (value.trim()) next.set('q', value)
          else next.delete('q')
        },
        { replace: true },
      )
    },
    [updateParams],
  )

  const setSort = useCallback(
    (value) => {
      const cleanSort = VALID_SORTS.has(value) ? value : 'featured'
      updateParams((next) => {
        if (cleanSort === 'featured') next.delete('sort')
        else next.set('sort', cleanSort)
      })
    },
    [updateParams],
  )

  const clearFilters = useCallback(() => {
    setSearchParams(new URLSearchParams())
  }, [setSearchParams])

  const activeChips = useMemo(() => {
    const chips = []

    if (filters.q.trim()) {
      chips.push({
        id: 'q',
        label: `Search: “${filters.q.trim()}”`,
        onRemove: () =>
          updateParams((next) => {
            next.delete('q')
          }),
      })
    }

    for (const slug of filters.categories) {
      chips.push({
        id: `category-${slug}`,
        label: getCategoryLabel(slug),
        onRemove: () => toggleCategory(slug),
      })
    }

    for (const slug of filters.concerns) {
      chips.push({
        id: `concern-${slug}`,
        label: getConcernLabel(slug),
        onRemove: () => toggleConcern(slug),
      })
    }

    if (filters.minPrice !== null || filters.maxPrice !== null) {
      const minText = filters.minPrice !== null ? formatPrice(filters.minPrice) : '₹0'
      const maxText = filters.maxPrice !== null ? formatPrice(filters.maxPrice) : 'Any'
      chips.push({
        id: 'price',
        label: `Price: ${minText} – ${maxText}`,
        onRemove: () => setPriceRange(null, null),
      })
    }

    if (filters.inStockOnly) {
      chips.push({
        id: 'inStock',
        label: 'In stock only',
        onRemove: () => setInStockOnly(false),
      })
    }

    return chips
  }, [filters, setInStockOnly, setPriceRange, toggleCategory, toggleConcern, updateParams])

  return {
    filters,
    activeChips,
    hasActiveFilters: activeChips.length > 0,
    toggleCategory,
    toggleConcern,
    setPriceRange,
    setInStockOnly,
    setQuery,
    setSort,
    clearFilters,
  }
}
