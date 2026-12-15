import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import ProductGrid from './ProductGrid'
import { ROUTES } from '@/config/routes'

export default function RelatedProducts({ products }) {
  if (!products || products.length === 0) return null

  return (
    <section
      aria-labelledby="related-products-heading"
      className="border-t border-wisteria/50 bg-lilac/30 py-14 sm:py-20"
    >
      <Container>
        <SectionHeading
          headingId="related-products-heading"
          eyebrow="Complete Your Ritual"
          title="Pairs calmly with"
          actionLabel="View full shop"
          actionTo={ROUTES.shop}
        />

        <div className="mt-10">
          <ProductGrid products={products} columns="shelf" />
        </div>
      </Container>
    </section>
  )
}
