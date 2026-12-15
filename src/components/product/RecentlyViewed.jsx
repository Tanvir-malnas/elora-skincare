import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import ProductGrid from './ProductGrid'

export default function RecentlyViewed({ products }) {
  if (!products || products.length === 0) return null

  return (
    <section
      aria-labelledby="recently-viewed-heading"
      className="border-t border-wisteria/50 py-14 sm:py-20"
    >
      <Container>
        <SectionHeading
          headingId="recently-viewed-heading"
          eyebrow="Your History"
          title="Recently viewed"
        />

        <div className="mt-10">
          <ProductGrid products={products} columns="shelf" />
        </div>
      </Container>
    </section>
  )
}
