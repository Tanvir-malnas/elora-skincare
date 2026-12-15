import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function PasswordInput({
  id,
  name,
  label,
  value,
  onChange,
  error,
  autoComplete,
  placeholder = '••••••••',
  required = false,
  inputRef,
}) {
  const [visible, setVisible] = useState(false)
  const errorId = `${id}-error`

  return (
    <div>
      <label
        htmlFor={id}
        className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-ink"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-plum">
            *
          </span>
        )}
      </label>

      <div className="relative mt-2 flex items-center">
        <input
          ref={inputRef}
          id={id}
          name={name ?? id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-11 w-full rounded-sm border bg-white pl-3.5 pr-11 text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none ${
            error ? 'border-ink focus:border-ink' : 'border-wisteria focus:border-plum'
          }`}
        />

        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          className="absolute right-1.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm text-ink-soft transition-colors hover:bg-mist hover:text-ink"
        >
          {visible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
        </button>
      </div>

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-ink">
          {error}
        </p>
      )}
    </div>
  )
}
