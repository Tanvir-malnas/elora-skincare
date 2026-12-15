import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { CATEGORIES } from '@/data/home'
import { ROUTES } from '@/config/routes'

export default function CategoryGrid() {
  return (
    <section aria-labelledby="categories-heading" className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            headingId="categories-heading"
            eyebrow="Curated Rituals"
            title="Shop by category"
            description="Four foundational textures crafted to work calmly together, or slip effortlessly into what you already love."
            actionLabel="Browse all skincare"
            actionTo={ROUTES.shop}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.06}>
              <Link
                to={category.to}
                className="group block border border-wisteria/50 bg-white transition-colors duration-300 hover:border-plum/60"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-lilac/30">
                  <img
                    src={category.image.src}
                    alt={category.image.alt}
                    width={category.image.width}
                    height={category.image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 border border-wisteria/60 bg-mist/90 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ink">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-ink-soft">
                      {category.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-ink transition-colors group-hover:text-plum">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs text-ink-soft">{category.countLabel}</p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-wisteria/60 text-ink transition-colors group-hover:border-plum group-hover:bg-plum group-hover:text-white">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
