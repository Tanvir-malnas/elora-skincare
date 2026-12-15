import { ShoppingBag } from 'lucide-react'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import ProductGrid from '@/components/product/ProductGrid'
import { BESTSELLERS } from '@/data/products'
import { ROUTES } from '@/config/routes'

export default function EmptyCart() {
  const recommendations = BESTSELLERS.slice(0, 4)

  return (
    <div className="space-y-16">
      <div className="border border-wisteria/70 bg-white px-6 py-16 text-center sm:px-10 sm:py-20">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center border border-wisteria/70 bg-mist text-plum">
          <ShoppingBag size={24} strokeWidth={1.6} aria-hidden="true" />
        </span>

        <h2 className="mt-6 font-display text-3xl text-ink sm:text-4xl">
          Your shopping bag is empty
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
          Take your time exploring our calm botanical cleansers, serums and barrier creams in
          frosted lavender glass.
        </p>

        <div className="mt-8">
          <Button to={ROUTES.shop}>Explore Collection</Button>
        </div>
      </div>

      <section aria-labelledby="empty-cart-recommendations">
        <SectionHeading
          headingId="empty-cart-recommendations"
          eyebrow="Begin With Calm"
          title="Bestselling formulations"
          actionLabel="View all skincare"
          actionTo={ROUTES.shop}
        />
        <div className="mt-8">
          <ProductGrid products={recommendations} columns="shelf" />
        </div>
      </section>
    </div>
  )
}
