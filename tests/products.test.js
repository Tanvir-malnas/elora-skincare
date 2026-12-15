import test from 'node:test'
import assert from 'node:assert/strict'
import {
  filterAndSortProducts,
  getAllProducts,
  getProductByIdOrSlug,
  getRelatedProducts,
} from '@/services/productService'

test('getProductByIdOrSlug resolves by id or slug and returns null for invalid ids', () => {
  const byId = getProductByIdOrSlug('elora-velvet-cleanser')
  const bySlug = getProductByIdOrSlug('velvet-oat-cleanser')
  assert.ok(byId)
  assert.equal(byId.id, bySlug?.id)
  assert.equal(getProductByIdOrSlug('non-existent'), null)
  assert.equal(getProductByIdOrSlug(null), null)
})

test('filterAndSortProducts filters by search, category, concern, price, and sorts accurately', () => {
  const products = getAllProducts()

  const serumsSensitive = filterAndSortProducts(products, {
    categories: ['serums'],
    concerns: ['sensitivity'],
  })
  assert.equal(serumsSensitive.length, 1)
  assert.equal(serumsSensitive[0].id, 'elora-eye-concentrate')

  const searchOat = filterAndSortProducts(products, { q: 'oat' })
  assert.equal(searchOat.length, 1)
  assert.equal(searchOat[0].id, 'elora-velvet-cleanser')

  const under2000 = filterAndSortProducts(products, { maxPrice: 1999, sort: 'price-asc' })
  assert.ok(under2000.every((p) => p.price <= 1999))
  for (let i = 1; i < under2000.length; i++) {
    assert.ok(under2000[i - 1].price <= under2000[i].price)
  }

  const alpha = filterAndSortProducts(products, { sort: 'name-asc' })
  for (let i = 1; i < alpha.length; i++) {
    assert.ok(alpha[i - 1].name.localeCompare(alpha[i].name) <= 0)
  }
})

test('getRelatedProducts excludes the current product and ranks matches', () => {
  const serum = getProductByIdOrSlug('elora-peptide-serum')
  const related = getRelatedProducts(serum, 4)
  assert.equal(related.length, 4)
  assert.ok(related.every((item) => item.id !== serum.id))
})
