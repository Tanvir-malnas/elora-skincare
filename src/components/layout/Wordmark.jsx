import { Link } from 'react-router-dom'
import { ROUTES } from '@/config/routes'
import { SITE } from '@/config/site'

export default function Wordmark({ className = 'text-xl sm:text-2xl' }) {
  return (
    <Link
      to={ROUTES.home}
      aria-label={`${SITE.name} home`}
      className={`font-display font-medium tracking-[0.24em] text-ink sm:tracking-[0.28em] ${className}`}
    >
      {SITE.name}
    </Link>
  )
}
