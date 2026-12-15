import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import {
  NON_INDEXABLE_PREFIXES,
  PRODUCTION_URL,
  SOCIAL_SHARE_IMAGE,
  buildCanonicalUrl,
  isIndexablePath,
} from '@/config/seo'
import { ROUTES, productPath } from '@/config/routes'
import { PRODUCTS } from '@/data/products'

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('buildCanonicalUrl formats production canonicals cleanly', () => {
  assert.equal(buildCanonicalUrl('/'), `${PRODUCTION_URL}/`)
  assert.equal(buildCanonicalUrl('/shop?category=serums&sort=price-asc'), `${PRODUCTION_URL}/shop`)
  assert.equal(buildCanonicalUrl('/faq/'), `${PRODUCTION_URL}/faq`)
  assert.equal(
    buildCanonicalUrl('/product/elora-velvet-cleanser#details'),
    `${PRODUCTION_URL}/product/elora-velvet-cleanser`,
  )
})

test('isIndexablePath separates public SEO routes from private or utility routes', () => {
  assert.equal(isIndexablePath(ROUTES.home), true)
  assert.equal(isIndexablePath(ROUTES.shop), true)
  assert.equal(isIndexablePath(ROUTES.faq), true)
  assert.equal(isIndexablePath(productPath(PRODUCTS[0].id)), true)

  for (const prefix of NON_INDEXABLE_PREFIXES) {
    assert.equal(isIndexablePath(prefix), false)
    assert.equal(isIndexablePath(`${prefix}/sample`), false)
  }
})

test('sitemap.xml includes public indexable routes and excludes disallowed routes', () => {
  const xml = fs.readFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), 'utf8')
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

  assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'))
  assert.ok(locs.includes(`${PRODUCTION_URL}/`))
  assert.ok(locs.includes(`${PRODUCTION_URL}${ROUTES.shop}`))
  assert.ok(locs.includes(`${PRODUCTION_URL}${ROUTES.faq}`))

  for (const product of PRODUCTS) {
    assert.ok(
      locs.includes(`${PRODUCTION_URL}${productPath(product.id)}`),
      `Missing sitemap URL for ${product.id}`,
    )
  }

  for (const prefix of NON_INDEXABLE_PREFIXES) {
    assert.ok(
      !locs.some((loc) => loc.startsWith(`${PRODUCTION_URL}${prefix}`)),
      `Non-indexable prefix ${prefix} should not be in sitemap.xml`,
    )
  }
})

test('robots.txt, index.html, and vercel.json match production URL and SPA routing config', () => {
  const robots = fs.readFileSync(path.join(ROOT_DIR, 'public', 'robots.txt'), 'utf8')
  assert.ok(robots.includes(`Sitemap: ${PRODUCTION_URL}/sitemap.xml`))
  assert.ok(robots.includes('Allow: /'))

  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8')
  assert.ok(html.includes(`<link rel="canonical" href="${PRODUCTION_URL}/" />`))
  assert.ok(html.includes(`<meta property="og:url" content="${PRODUCTION_URL}/" />`))
  assert.ok(html.includes(`<meta property="og:image" content="${SOCIAL_SHARE_IMAGE}" />`))
  assert.ok(html.includes(`<meta name="twitter:url" content="${PRODUCTION_URL}/" />`))
  assert.ok(html.includes(`<meta name="twitter:image" content="${SOCIAL_SHARE_IMAGE}" />`))

  const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf8'))
  assert.ok(Array.isArray(vercelConfig.rewrites))
  assert.ok(
    vercelConfig.rewrites.some((rule) => rule.destination === '/index.html'),
    'vercel.json must rewrite SPA routes to /index.html',
  )
})
