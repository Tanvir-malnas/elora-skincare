import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import ProductCard from '@/components/product/ProductCard'
import { BESTSELLERS } from '@/data/products'
import { ROUTES } from '@/config/routes'

export default function BestsellersSection() {
  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="border-y border-wisteria/50 bg-lilac/35 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            headingId="bestsellers-heading"
            eyebrow="Most Requested"
            title="Bestselling formulations"
            description="Our signature frosted-glass essentials — priced in INR and ready to add to your bag or wishlist."
            actionLabel="View all bestsellers"
            actionTo={`${ROUTES.shop}?sort=bestselling`}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          {BESTSELLERS.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.05} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
