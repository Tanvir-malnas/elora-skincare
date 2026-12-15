import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Heart } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import ProductGrid from '@/components/product/ProductGrid'
import SectionHeading from '@/components/ui/SectionHeading'
import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import useWishlist from '@/hooks/useWishlist'
import { getProductByIdOrSlug } from '@/services/productService'
import { BESTSELLERS } from '@/data/products'
import { ROUTES } from '@/config/routes'

export default function Wishlist() {
  usePageTitle(PAGE_SEO.wishlist.title, PAGE_SEO.wishlist.description)
  const { ids, clear } = useWishlist()

  const savedProducts = useMemo(
    () => ids.map((id) => getProductByIdOrSlug(id)).filter(Boolean),
    [ids],
  )

  const recommendations = useMemo(() => BESTSELLERS.slice(0, 4), [])

  return (
    <>
      <section className="border-b border-wisteria/60 bg-lilac/30 py-8 sm:py-10">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-soft">
            <Link to={ROUTES.home} className="transition-colors hover:text-plum">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-ink">
              Wishlist
            </span>
          </nav>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
                Saved Rituals
              </p>
              <h1 className="mt-1.5 font-display text-4xl text-ink sm:text-5xl">
                Your Wishlist
              </h1>
            </div>

            <div className="flex items-center gap-5">
              <p className="text-sm text-ink-soft">
                <span className="font-medium text-ink">{savedProducts.length}</span>{' '}
                {savedProducts.length === 1 ? 'saved product' : 'saved products'}
              </p>
              {savedProducts.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="cursor-pointer text-xs text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
                >
                  Clear wishlist
                </button>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        {savedProducts.length === 0 ? (
          <div className="space-y-16">
            <div className="border border-wisteria/70 bg-white px-6 py-16 text-center sm:px-10 sm:py-20">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center border border-wisteria/70 bg-mist text-plum">
                <Heart size={24} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-3xl text-ink sm:text-4xl">
                Nothing saved yet
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
                Tap the heart icon on any ÉLORA cleanser, serum or overnight balm to keep your
                curated favourites here.
              </p>
              <div className="mt-8">
                <Button to={ROUTES.shop}>Continue shopping</Button>
              </div>
            </div>

            <section aria-labelledby="empty-wishlist-recommendations">
              <SectionHeading
                headingId="empty-wishlist-recommendations"
                eyebrow="Curated Favourites"
                title="Bestselling formulations"
                actionLabel="Explore all skincare"
                actionTo={ROUTES.shop}
              />
              <div className="mt-8">
                <ProductGrid products={recommendations} columns="shelf" />
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-10">
            <ProductGrid products={savedProducts} columns="shelf" showStockStatus />

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-wisteria/50 pt-6">
              <p className="text-xs text-ink-soft">
                Saved items persist locally in your browser. Tap the heart icon on any card to
                remove it.
              </p>
              <Button to={ROUTES.shop} variant="secondary">
                Continue shopping
              </Button>
            </div>
          </div>
        )}
      </Container>
    </>
  )
}
