import { Droplets, Flower2, Sparkles, Truck } from 'lucide-react'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import { BRAND_BENEFITS } from '@/data/home'

const ICONS = {
  Flower2,
  Droplets,
  Sparkles,
  Truck,
}

export default function BenefitsStrip() {
  return (
    <section aria-label="Brand philosophy" className="border-b border-wisteria/50 bg-white/70">
      <Container className="py-8 sm:py-10">
        <Reveal>
          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-wisteria/50">
            {BRAND_BENEFITS.map((item) => {
              const Icon = ICONS[item.icon] ?? Flower2
              return (
                <li
                  key={item.id}
                  className="flex items-start gap-4 lg:px-7 first:lg:pl-0 last:lg:pr-0"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-wisteria/60 bg-mist text-plum">
                    <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-sans text-sm font-medium tracking-wide text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
