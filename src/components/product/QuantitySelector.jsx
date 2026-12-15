import { Minus, Plus } from 'lucide-react'

export default function QuantitySelector({ value, min = 1, max = 10, disabled = false, onChange }) {
  const canDecrease = !disabled && value > min
  const canIncrease = !disabled && value < max

  return (
    <div className="inline-flex h-12 items-center border border-wisteria bg-white">
      <button
        type="button"
        onClick={() => canDecrease && onChange(value - 1)}
        disabled={!canDecrease}
        aria-label="Decrease quantity"
        className="inline-flex h-full w-11 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-mist hover:text-plum disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus size={15} aria-hidden="true" />
      </button>

      <span
        aria-live="polite"
        aria-label={`Quantity ${value}`}
        className="min-w-10 text-center font-sans text-sm font-medium text-ink"
      >
        {value}
      </span>

      <button
        type="button"
        onClick={() => canIncrease && onChange(value + 1)}
        disabled={!canIncrease}
        aria-label="Increase quantity"
        className="inline-flex h-full w-11 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-mist hover:text-plum disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus size={15} aria-hidden="true" />
      </button>
    </div>
  )
}
