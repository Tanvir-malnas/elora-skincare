import Button from './Button'

export default function SectionHeading({
  headingId,
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div
      className={`flex flex-col gap-4 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && (
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
            {eyebrow}
          </p>
        )}
        <h2 id={headingId} className="mt-2.5 text-3xl text-ink sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">{description}</p>
        )}
      </div>

      {actionLabel && actionTo && (
        <div className="shrink-0">
          <Button to={actionTo} variant="link" className="text-sm uppercase tracking-[0.12em]">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  )
}
