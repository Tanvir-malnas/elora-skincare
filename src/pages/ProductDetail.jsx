import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import usePageTitle from '@/hooks/usePageTitle'
import useRecentlyViewed from '@/hooks/useRecentlyViewed'
import { ROUTES, productPath } from '@/config/routes'
import {
  getCategoryLabel,
  getProductByIdOrSlug,
  getRelatedProducts,
} from '@/services/productService'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInformation from '@/components/product/ProductInformation'
import RelatedProducts from '@/components/product/RelatedProducts'
import RecentlyViewed from '@/components/product/RecentlyViewed'

export default function ProductDetail() {
  const { productId } = useParams()
  const product = useMemo(() => getProductByIdOrSlug(productId), [productId])

  usePageTitle(
    product ? product.name : 'Product not found',
    product
      ? `${product.name} (${product.volume}) — ${product.subtitle}. ${product.description}`
      : 'The requested ÉLORA formulation could not be found.',
    {
      canonicalPath: product ? productPath(product.id) : undefined,
      noIndex: !product,
      imagePath: product?.images?.[0]?.src,
    },
  )

  const { products: recentlyViewed, recordView } = useRecentlyViewed(product?.id ?? null)

  useEffect(() => {
    if (product?.id) {
      recordView(product.id)
    }
  }, [product?.id, recordView])

  const relatedProducts = useMemo(
    () => (product ? getRelatedProducts(product, 4) : []),
    [product],
  )

  if (!product) {
    return (
      <Container className="py-16 sm:py-24">
        <div className="max-w-xl border border-wisteria/60 bg-white p-8 sm:p-12">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
            Formulation Unavailable
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Product not found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
            We couldn’t find a formulation matching “{productId}”. It may have moved or the link
            may be incomplete.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to={ROUTES.shop}>Browse all skincare</Button>
            <Button to={ROUTES.home} variant="secondary">
              Back to home
            </Button>
          </div>
        </div>
      </Container>
    )
  }

  return (
    <>
      <Container className="py-8 sm:py-12">
        {/* Breadcrumb navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-ink-soft"
        >
          <Link to={ROUTES.home} className="transition-colors hover:text-plum">
            Home
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link to={ROUTES.shop} className="transition-colors hover:text-plum">
            Shop
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link
            to={`${ROUTES.shop}?category=${product.category}`}
            className="transition-colors hover:text-plum"
          >
            {getCategoryLabel(product.category)}
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page" className="font-medium text-ink">
            {product.name}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <ProductGallery key={product.id} images={product.images} productName={product.name} />
          </div>

          <div className="lg:col-span-6">
            <ProductInformation key={product.id} product={product} />
          </div>
        </div>
      </Container>

      <RelatedProducts products={relatedProducts} />
      <RecentlyViewed products={recentlyViewed} />
    </>
  )
}
