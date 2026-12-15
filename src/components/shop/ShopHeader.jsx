import { Link } from 'react-router-dom'
import { ChevronRight, Search, X } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ROUTES } from '@/config/routes'

export default function ShopHeader({ query, onQueryChange }) {
  return (
    <section className="border-b border-wisteria/60 bg-lilac/30 py-7 sm:py-9">
      <Container>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-soft">
          <Link to={ROUTES.home} className="transition-colors hover:text-plum">
            Home
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page" className="font-medium text-ink">
            Shop
          </span>
        </nav>

        <div className="mt-3.5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
              Botanical Apothecary
            </p>
            <h1 className="mt-1.5 font-display text-3xl text-ink sm:text-4xl lg:text-5xl">
              All Skincare
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Unhurried formulations in frosted lavender glass. Filter by ritual category, skin
              concern or INR price range.
            </p>
          </div>

          {/* Inline catalogue search */}
          <div className="w-full lg:max-w-sm">
            <label htmlFor="shop-catalogue-search" className="sr-only">
              Search catalogue by name, subtitle or category
            </label>
            <div className="relative flex items-center">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 text-ink-soft"
              />
              <input
                id="shop-catalogue-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search cleansers, serums, oat..."
                className="h-11 w-full rounded-sm border border-wisteria bg-white pl-10 pr-10 text-sm text-ink placeholder:text-ink-soft/75 focus:border-plum focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search term"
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
  )
}
