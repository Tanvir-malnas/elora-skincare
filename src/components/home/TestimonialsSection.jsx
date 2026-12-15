import { Quote } from 'lucide-react'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { TESTIMONIALS_DATA } from '@/data/home'

export default function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            headingId="testimonials-heading"
            eyebrow={TESTIMONIALS_DATA.eyebrow}
            title={TESTIMONIALS_DATA.title}
            description={TESTIMONIALS_DATA.disclaimer}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12">
          {TESTIMONIALS_DATA.items.map((review, idx) => (
            <Reveal key={review.id} delay={idx * 0.06} className="h-full">
              <figure className="flex h-full flex-col justify-between border border-wisteria/50 bg-white p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <Quote size={20} strokeWidth={1.5} className="text-wisteria" aria-hidden="true" />
                    <span className="border border-wisteria/50 bg-mist px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                      Demo Preview
                    </span>
                  </div>
                  <blockquote className="mt-5 font-display text-xl leading-relaxed text-ink sm:text-2xl">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-wisteria/40 pt-4">
                  <p className="text-sm font-medium text-ink">{review.author}</p>
                  <p className="mt-0.5 text-xs text-ink-soft">{review.location}</p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-plum">
                    {review.productName}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
