import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { SKIN_CONCERNS } from '@/data/home'
import { ROUTES } from '@/config/routes'

export default function SkinConcernsSection() {
  return (
    <section
      id="concerns"
      aria-labelledby="concerns-heading"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
              Guided Selection
            </p>
            <h2
              id="concerns-heading"
              className="mt-3 font-display text-3xl text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Shop by how your skin feels today
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
              Skin needs shift with weather, travel and rest. Filter our showcase by the tactile
              comfort your skin is asking for most.
            </p>
            <div className="mt-8">
              <Button to={ROUTES.shop} variant="secondary">
                Explore full index
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SKIN_CONCERNS.map((concern, idx) => (
              <Reveal key={concern.id} delay={idx * 0.06} className="h-full">
                <Link
                  to={concern.to}
                  className="group flex h-full flex-col justify-between border border-wisteria/60 bg-white p-6 transition-colors duration-300 hover:border-plum sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg italic text-plum">
                        {concern.number}
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="text-ink-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:text-plum"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-2xl text-ink transition-colors group-hover:text-plum">
                      {concern.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                      {concern.summary}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-wisteria/40 pt-3.5 text-[11px] uppercase tracking-[0.14em] text-plum">
                    Key botanical · {concern.keyIngredient}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
