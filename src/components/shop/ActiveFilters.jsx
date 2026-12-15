import { X } from 'lucide-react'

export default function ActiveFilters({ chips, onClearAll }) {
  if (chips.length === 0) return null

  return (
    <div aria-label="Active filters" className="mb-6 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={chip.onRemove}
          aria-label={`Remove filter ${chip.label}`}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-wisteria bg-white px-3 py-1.5 text-xs text-ink transition-colors hover:border-plum hover:text-plum"
        >
          <span>{chip.label}</span>
          <X size={13} aria-hidden="true" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 cursor-pointer text-xs text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
      >
        Clear all
      </button>
    </div>
  )
}
