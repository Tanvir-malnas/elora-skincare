import { Link } from 'react-router-dom'

const base =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm font-sans text-sm font-medium tracking-wide transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-plum text-white hover:bg-plum-deep',
  secondary: 'border border-plum text-plum hover:bg-plum hover:text-white',
  link: 'text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum',
  light: 'bg-mist text-ink hover:bg-lilac',
  lightLink: 'text-lilac underline decoration-wisteria/60 underline-offset-4 hover:text-white hover:decoration-white',
}

const sizes = {
  md: 'h-12 px-8',
  sm: 'h-10 px-5',
  none: '',
}

/**
 * One button for the whole site.
 * - pass `to`   -> renders a router <Link> (internal page)
 * - pass `href` -> renders a normal <a> (external)
 * - otherwise   -> renders a <button>
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size,
  className = '',
  children,
  ...props
}) {
  const resolvedSize = size ?? (variant === 'link' || variant === 'lightLink' ? 'none' : 'md')
  const classes = `${base} ${variants[variant]} ${sizes[resolvedSize]} ${className}`

  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  if (href) return <a href={href} className={classes} {...props}>{children}</a>
  return <button type="button" className={classes} {...props}>{children}</button>
}
