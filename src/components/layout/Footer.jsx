import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Wordmark from './Wordmark'
import { FOOTER_GROUPS, SITE } from '@/config/site'
import { ROUTES } from '@/config/routes'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-wisteria/60 bg-lilac text-ink">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <Wordmark className="text-3xl" />
            <p className="mt-4 font-display text-2xl italic text-ink">{SITE.tagline}</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
              {SITE.demoNotice}
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-ink-soft">
              INR Pricing · Lavender Serenity Theme
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink">
                {group.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-plum"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>

      <div className="border-t border-wisteria/80">
        <Container className="flex flex-col gap-3 py-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {YEAR} {SITE.name}. A luxury skincare demo storefront — no real orders or payments.</p>
          <div className="flex items-center gap-6">
            <Link to={ROUTES.styleGuide} className="transition-colors hover:text-ink">
              Style guide
            </Link>
            <Link to={ROUTES.shop} className="transition-colors hover:text-ink">
              Browse collection
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  )
}
