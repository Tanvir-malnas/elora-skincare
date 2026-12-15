import { PRODUCTS } from '@/data/products'

const isMockMode = !import.meta.env?.VITE_API_BASE_URL

export const CATEGORY_OPTIONS = [
  { value: 'cleansers', label: 'Cleansers & Mists' },
  { value: 'serums', label: 'Serums' },
  { value: 'moisturisers', label: 'Moisturisers' },
  { value: 'night-care', label: 'Night Care' },
]

export const CONCERN_OPTIONS = [
  { value: 'sensitivity', label: 'Sensitivity' },
  { value: 'dryness', label: 'Dryness' },
  { value: 'dullness', label: 'Dullness' },
  { value: 'barrier-care', label: 'Barrier Care' },
]

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'bestselling', label: 'Bestsellers' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'name-asc', label: 'Name: A–Z' },
]

export const VALID_CATEGORIES = new Set(CATEGORY_OPTIONS.map((c) => c.value))
export const VALID_CONCERNS = new Set(CONCERN_OPTIONS.map((c) => c.value))
export const VALID_SORTS = new Set(SORT_OPTIONS.map((s) => s.value))

export function getCategoryLabel(slug) {
  return CATEGORY_OPTIONS.find((c) => c.value === slug)?.label ?? slug
}

export function getConcernLabel(slug) {
  return CONCERN_OPTIONS.find((c) => c.value === slug)?.label ?? slug
}

/**
 * Synchronous catalogue accessor backed by local mock data while isMockMode is true.
 * Preserves shape parity for future httpClient REST endpoints.
 */
export function getAllProducts() {
  if (!isMockMode) {
    // Future API integration will fetch from `/products` via httpClient.
    return PRODUCTS
  }
  return PRODUCTS
}

export function getProductByIdOrSlug(idOrSlug) {
  if (!idOrSlug || typeof idOrSlug !== 'string') return null
  return (
    getAllProducts().find(
      (product) => product.id === idOrSlug || product.slug === idOrSlug,
    ) ?? null
  )
}

export function getPriceBounds(products = getAllProducts()) {
  if (products.length === 0) return { min: 0, max: 5000 }
  const prices = products.map((p) => p.price)
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  }
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return []
  const others = getAllProducts().filter((item) => item.id !== product.id)

  const scored = others.map((candidate) => {
    let score = 0
    if (candidate.category === product.category) score += 3
    for (const concern of candidate.concerns) {
      if (product.concerns.includes(concern)) score += 1
    }
    return { candidate, score }
  })

  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((entry) => entry.candidate)
}

export function filterAndSortProducts(products, filters) {
  const {
    q = '',
    categories = [],
    concerns = [],
    minPrice = null,
    maxPrice = null,
    inStockOnly = false,
    sort = 'featured',
  } = filters

  const term = q.trim().toLowerCase()

  const filtered = products.filter((product) => {
    if (categories.length > 0 && !categories.includes(product.category)) {
      return false
    }

    if (
      concerns.length > 0 &&
      !concerns.some((concern) => product.concerns.includes(concern))
    ) {
      return false
    }

    if (minPrice !== null && product.price < minPrice) {
      return false
    }

    if (maxPrice !== null && product.price > maxPrice) {
      return false
    }

    if (inStockOnly && product.stock < 1) {
      return false
    }

    if (term) {
      const categoryLabel = getCategoryLabel(product.category).toLowerCase()
      const matchesText =
        product.name.toLowerCase().includes(term) ||
        product.subtitle.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        categoryLabel.includes(term)
      if (!matchesText) return false
    }

    return true
  })

  const sorted = [...filtered]
  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'bestselling':
      sorted.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller))
      break
    case 'newest':
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival))
      break
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'featured':
    default:
      break
  }

  return sorted
}
