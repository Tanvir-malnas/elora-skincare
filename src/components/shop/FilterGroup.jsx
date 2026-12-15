import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export default function FilterGroup({ title, options, selectedValues, onToggle, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <fieldset className="border-b border-wisteria/50 pb-5">
      <legend className="sr-only">{title}</legend>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between py-1 text-left font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink"
      >
        <span>{title}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`text-ink-soft transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul className="mt-3.5 space-y-2.5">
          {options.map((option) => {
            const checked = selectedValues.includes(option.value)
            return (
              <li key={option.value}>
                <label className="group flex cursor-pointer items-center gap-3 text-sm text-ink-soft transition-colors hover:text-ink">
                  <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggle(option.value)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-4 w-4 items-center justify-center rounded-sm border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum ${
                        checked
                          ? 'border-plum bg-plum text-white'
                          : 'border-wisteria bg-white group-hover:border-plum'
                      }`}
                    >
                      {checked && <Check size={11} strokeWidth={2.5} />}
                    </span>
                  </span>
                  <span className={checked ? 'font-medium text-ink' : ''}>{option.label}</span>
                </label>
              </li>
            )
          })}
        </ul>
      )}
    </fieldset>
  )
}
