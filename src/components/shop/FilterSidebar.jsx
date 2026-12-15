import { useState } from 'react'
import { Check } from 'lucide-react'
import FilterGroup from './FilterGroup'
import { CATEGORY_OPTIONS, CONCERN_OPTIONS } from '@/services/productService'

const PRICE_PRESETS = [
  { label: 'Under ₹2,000', min: null, max: 1999 },
  { label: '₹2,000 – ₹3,000', min: 2000, max: 3000 },
]

export default function FilterSidebar({
  filters,
  priceBounds,
  hasActiveFilters,
  onToggleCategory,
  onToggleConcern,
  onPriceChange,
  onToggleInStock,
  onClearAll,
  embedded = false,
}) {
  const filterKey = `${filters.minPrice ?? ''}|${filters.maxPrice ?? ''}`
  const syncedMin = filters.minPrice !== null ? String(filters.minPrice) : ''
  const syncedMax = filters.maxPrice !== null ? String(filters.maxPrice) : ''

  const [draft, setDraft] = useState({ key: filterKey, min: syncedMin, max: syncedMax })
  const minDraft = draft.key === filterKey ? draft.min : syncedMin
  const maxDraft = draft.key === filterKey ? draft.max : syncedMax

  const handlePriceSubmit = (event) => {
    event.preventDefault()
    onPriceChange(minDraft === '' ? null : minDraft, maxDraft === '' ? null : maxDraft)
  }

  return (
    <div className="space-y-6">
      {!embedded && (
        <div className="flex items-center justify-between border-b border-wisteria/60 pb-3">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-ink">
            Filters
          </h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearAll}
              className="cursor-pointer text-xs text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
            >
              Clear all
            </button>
          )}
        </div>
      )}

      <FilterGroup
        title="Category"
        options={CATEGORY_OPTIONS}
        selectedValues={filters.categories}
        onToggle={onToggleCategory}
      />

      <FilterGroup
        title="Skin Concern"
        options={CONCERN_OPTIONS}
        selectedValues={filters.concerns}
        onToggle={onToggleConcern}
      />

      {/* Price range */}
      <form onSubmit={handlePriceSubmit} className="border-b border-wisteria/50 pb-5">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink">
          Price Range (INR)
        </p>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor={embedded ? 'mobile-min-price' : 'desktop-min-price'} className="sr-only">
              Minimum price in INR
            </label>
            <input
              id={embedded ? 'mobile-min-price' : 'desktop-min-price'}
              type="number"
              min={0}
              inputMode="numeric"
              value={minDraft}
              onChange={(e) => setDraft({ key: filterKey, min: e.target.value, max: maxDraft })}
              placeholder={`Min ₹${priceBounds.min}`}
              className="h-9 w-full rounded-sm border border-wisteria bg-white px-2.5 text-xs text-ink placeholder:text-ink-soft/70 focus:border-plum focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor={embedded ? 'mobile-max-price' : 'desktop-max-price'} className="sr-only">
              Maximum price in INR
            </label>
            <input
              id={embedded ? 'mobile-max-price' : 'desktop-max-price'}
              type="number"
              min={0}
              inputMode="numeric"
              value={maxDraft}
              onChange={(e) => setDraft({ key: filterKey, min: minDraft, max: e.target.value })}
              placeholder={`Max ₹${priceBounds.max}`}
              className="h-9 w-full rounded-sm border border-wisteria bg-white px-2.5 text-xs text-ink placeholder:text-ink-soft/70 focus:border-plum focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const active = filters.minPrice === preset.min && filters.maxPrice === preset.max
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onPriceChange(preset.min, preset.max)}
                className={`cursor-pointer rounded-sm border px-2.5 py-1 text-[11px] transition-colors ${
                  active
                    ? 'border-plum bg-plum text-white'
                    : 'border-wisteria/70 bg-white text-ink-soft hover:border-plum hover:text-ink'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>

        <button
          type="submit"
          className="mt-3 inline-flex h-8 w-full cursor-pointer items-center justify-center rounded-sm border border-plum/70 bg-transparent text-[11px] font-medium uppercase tracking-[0.14em] text-plum transition-colors hover:bg-plum hover:text-white"
        >
          Apply price
        </button>
      </form>

      {/* Availability */}
      <div>
        <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink">
          Availability
        </p>
        <label className="group mt-3 flex cursor-pointer items-center gap-3 text-sm text-ink-soft transition-colors hover:text-ink">
          <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) => onToggleInStock(e.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={`inline-flex h-4 w-4 items-center justify-center rounded-sm border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum ${
                filters.inStockOnly
                  ? 'border-plum bg-plum text-white'
                  : 'border-wisteria bg-white group-hover:border-plum'
              }`}
            >
              {filters.inStockOnly && <Check size={11} strokeWidth={2.5} />}
            </span>
          </span>
          <span className={filters.inStockOnly ? 'font-medium text-ink' : ''}>
            In stock only
          </span>
        </label>
      </div>
    </div>
  )
}
