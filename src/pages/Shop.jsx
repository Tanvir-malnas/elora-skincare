import { useMemo, useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import Container from '@/components/ui/Container'
import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import useProductFilters from '@/hooks/useProductFilters'
import {
  filterAndSortProducts,
  getAllProducts,
  getPriceBounds,
} from '@/services/productService'
import ShopHeader from '@/components/shop/ShopHeader'
import FilterSidebar from '@/components/shop/FilterSidebar'
import MobileFilterDrawer from '@/components/shop/MobileFilterDrawer'
import ActiveFilters from '@/components/shop/ActiveFilters'
import SortDropdown from '@/components/shop/SortDropdown'
import EmptyResults from '@/components/shop/EmptyResults'
import ProductGrid from '@/components/product/ProductGrid'

export default function Shop() {
  usePageTitle(PAGE_SEO.shop.title, PAGE_SEO.shop.description)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const allProducts = useMemo(() => getAllProducts(), [])
  const priceBounds = useMemo(() => getPriceBounds(allProducts), [allProducts])

  const {
    filters,
    activeChips,
    hasActiveFilters,
    toggleCategory,
    toggleConcern,
    setPriceRange,
    setInStockOnly,
    setQuery,
    setSort,
    clearFilters,
  } = useProductFilters()

  const filteredProducts = useMemo(
    () => filterAndSortProducts(allProducts, filters),
    [allProducts, filters],
  )

  return (
    <>
      <ShopHeader query={filters.q} onQueryChange={setQuery} />

      <Container className="py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:items-start lg:gap-12">
          {/* Desktop filter sidebar */}
          <aside aria-label="Product filters" className="hidden lg:sticky lg:top-24 lg:block">
            <FilterSidebar
              filters={filters}
              priceBounds={priceBounds}
              hasActiveFilters={hasActiveFilters}
              onToggleCategory={toggleCategory}
              onToggleConcern={toggleConcern}
              onPriceChange={setPriceRange}
              onToggleInStock={setInStockOnly}
              onClearAll={clearFilters}
            />
          </aside>

          {/* Main catalogue column */}
          <div>
            {/* Toolbar: mobile filter trigger, result count & sort */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-wisteria/50 pb-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-sm border border-wisteria bg-white px-4 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-plum hover:text-plum lg:hidden"
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                  <span>Filters</span>
                  {activeChips.length > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-plum px-1 text-[10px] text-white">
                      {activeChips.length}
                    </span>
                  )}
                </button>
                <p className="text-sm text-ink-soft">
                  Showing <span className="font-medium text-ink">{filteredProducts.length}</span> of{' '}
                  {allProducts.length} {allProducts.length === 1 ? 'formulation' : 'formulations'}
                </p>
              </div>

              <SortDropdown value={filters.sort} onChange={setSort} />
            </div>

            <ActiveFilters chips={activeChips} onClearAll={clearFilters} />

            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} columns="shop" />
            ) : (
              <EmptyResults onReset={clearFilters} />
            )}
          </div>
        </div>
      </Container>

      <MobileFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        resultCount={filteredProducts.length}
        filters={filters}
        priceBounds={priceBounds}
        hasActiveFilters={hasActiveFilters}
        onToggleCategory={toggleCategory}
        onToggleConcern={toggleConcern}
        onPriceChange={setPriceRange}
        onToggleInStock={setInStockOnly}
        onClearAll={clearFilters}
      />
    </>
  )
}
