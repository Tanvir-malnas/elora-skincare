import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, HelpCircle, Search, X } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import FAQAccordion from '@/components/common/FAQAccordion'
import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import { ROUTES } from '@/config/routes'
import { FAQS, FAQ_CATEGORIES, filterFaqs } from '@/data/faqs'

export default function FAQ() {
  usePageTitle(PAGE_SEO.faq.title, PAGE_SEO.faq.description)

  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredFaqs = useMemo(
    () => filterFaqs(FAQS, { query, category: activeCategory }),
    [query, activeCategory],
  )

  const hasFilter = query.trim().length > 0 || activeCategory !== 'all'

  const resetFilters = () => {
    setQuery('')
    setActiveCategory('all')
  }

  return (
    <>
      <section className="border-b border-wisteria/60 bg-lilac/30 py-8 sm:py-12">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-soft">
            <Link to={ROUTES.home} className="transition-colors hover:text-plum">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-ink">
              FAQs
            </span>
          </nav>

          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
                Here to Help
              </p>
              <h1 className="mt-1.5 font-display text-4xl text-ink sm:text-5xl">
                Frequently Asked Questions
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft sm:text-base">
                A little clarity for your everyday beauty rituals — covering our demo formulations,
                promo codes, shipping policy and browser-local accounts.
              </p>
            </div>

            <div className="w-full lg:max-w-sm">
              <label htmlFor="faq-search-input" className="sr-only">
                Search frequently asked questions
              </label>
              <div className="relative flex items-center">
                <Search
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 text-ink-soft"
                />
                <input
                  id="faq-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search shipping, coupons, routines..."
                  className="h-11 w-full rounded-sm border border-wisteria bg-white pl-10 pr-10 text-sm text-ink placeholder:text-ink-soft/75 focus:border-plum focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 cursor-pointer p-1.5 text-ink-soft transition-colors hover:text-ink"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        {/* Category pills */}
        <div
          role="group"
          aria-label="Filter FAQs by category"
          className="flex flex-wrap items-center gap-2 border-b border-wisteria/50 pb-6"
        >
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`cursor-pointer rounded-sm border px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
              activeCategory === 'all'
                ? 'border-plum bg-plum text-white'
                : 'border-wisteria/70 bg-white text-ink hover:border-plum hover:text-plum'
            }`}
          >
            All Topics ({FAQS.length})
          </button>

          {FAQ_CATEGORIES.map((category) => {
            const active = activeCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={active}
                className={`cursor-pointer rounded-sm border px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'border-plum bg-plum text-white'
                    : 'border-wisteria/70 bg-white text-ink hover:border-plum hover:text-plum'
                }`}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-soft">
          <p>
            Showing <span className="font-medium text-ink">{filteredFaqs.length}</span> of{' '}
            {FAQS.length} questions
          </p>
          {hasFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
            >
              Clear search &amp; filters
            </button>
          )}
        </div>

        {/* FAQ List or Empty State */}
        <div className="mt-6">
          {filteredFaqs.length > 0 ? (
            <div className="border border-wisteria/70 bg-white px-6 py-2 sm:px-10">
              <FAQAccordion
                key={activeCategory}
                items={filteredFaqs}
                showCategory={activeCategory === 'all'}
              />
            </div>
          ) : (
            <div className="border border-wisteria/70 bg-white px-6 py-16 text-center sm:px-10">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-wisteria/70 bg-mist text-plum">
                <HelpCircle size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-3xl text-ink">No matching questions</h2>
              <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-ink-soft">
                No answers matched “{query.trim()}”. Clear your search or switch to All Topics to
                browse all {FAQS.length} ÉLORA FAQs.
              </p>
              <div className="mt-7">
                <Button onClick={resetFilters} variant="secondary">
                  Clear search &amp; filters
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Continue shopping CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-wisteria/60 bg-lilac/30 p-6 sm:p-8">
          <div>
            <p className="font-display text-2xl text-ink">Ready to explore the apothecary?</p>
            <p className="mt-1 text-xs text-ink-soft">
              All formulas, demo orders and account sessions remain illustrative frontend previews.
            </p>
          </div>
          <Button to={ROUTES.shop}>Continue Shopping</Button>
        </div>
      </Container>
    </>
  )
}
