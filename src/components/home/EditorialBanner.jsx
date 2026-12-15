import { ArrowRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { EDITORIAL_CAMPAIGN } from '@/data/home'

export default function EditorialBanner() {
  const { eyebrow, title, description, cta, secondaryCta, image } = EDITORIAL_CAMPAIGN

  return (
    <section aria-labelledby="editorial-heading" className="bg-ink text-mist">
      <div className="grid lg:grid-cols-12 lg:items-stretch">
        <div className="flex items-center py-14 sm:py-16 lg:col-span-5 lg:py-20">
          <Container className="lg:px-12 xl:px-16">
            <Reveal>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-wisteria">
                {eyebrow}
              </p>
              <h2
                id="editorial-heading"
                className="mt-4 font-display text-4xl leading-[1.08] text-white sm:text-5xl"
              >
                {title}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-lilac/90 sm:text-base">
                {description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to={cta.to} variant="light">
                  <span>{cta.label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
                <Button to={secondaryCta.to} variant="lightLink">
                  {secondaryCta.label}
                </Button>
              </div>
            </Reveal>
          </Container>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-plum-deep lg:col-span-7 lg:aspect-auto lg:min-h-[500px]">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
