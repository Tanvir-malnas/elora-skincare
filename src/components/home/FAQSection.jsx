import { ArrowRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import FAQAccordion from '@/components/common/FAQAccordion'
import { HOME_FAQS } from '@/data/faqs'
import { ROUTES } from '@/config/routes'

export default function FAQSection() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      className="border-t border-wisteria/50 bg-white/50 py-16 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.35fr] lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
              Here to Help
            </p>
            <h2
              id="home-faq-heading"
              className="mt-3 font-display text-3xl text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
              A little clarity for your everyday beauty rituals.
            </p>
            <div className="mt-8">
              <Button to={ROUTES.faq} variant="secondary">
                <span>View All FAQs</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="border border-wisteria/70 bg-white px-6 py-2 sm:px-8">
              <FAQAccordion items={HOME_FAQS} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
