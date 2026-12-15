export default function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  hint,
  placeholder,
  autoComplete,
  required = false,
  optional = false,
  readOnly = false,
  inputMode,
  maxLength,
  options,
  inputRef,
}) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = error ? errorId : hint ? hintId : undefined

  const controlClasses = `h-11 w-full rounded-sm border bg-white px-3.5 text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none ${
    error
      ? 'border-ink focus:border-ink'
      : 'border-wisteria focus:border-plum'
  } ${readOnly ? 'bg-mist/70 text-ink-soft cursor-default' : ''}`

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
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
        {optional && <span className="text-[11px] text-ink-soft">Optional</span>}
      </div>

      <div className="mt-2">
        {options ? (
          <select
            ref={inputRef}
            id={id}
            name={name ?? id}
            value={value}
            onChange={onChange}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={`${controlClasses} cursor-pointer`}
          >
            <option value="">Select {label.toLowerCase()}</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <input
            ref={inputRef}
            id={id}
            name={name ?? id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            autoComplete={autoComplete}
            readOnly={readOnly}
            inputMode={inputMode}
            maxLength={maxLength}
            aria-required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={controlClasses}
          />
        )}
      </div>

      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-ink-soft">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-ink">
          {error}
        </p>
      )}
    </div>
  )
}
