import { SORT_OPTIONS } from '@/services/productService'

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="flex items-center gap-2.5">
      <label
        htmlFor="shop-sort-select"
        className="whitespace-nowrap text-xs uppercase tracking-[0.14em] text-ink-soft"
      >
        Sort by
      </label>
      <select
        id="shop-sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 cursor-pointer rounded-sm border border-wisteria bg-white px-3 pr-8 text-sm text-ink focus:border-plum focus:outline-none"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
