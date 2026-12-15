import { Link } from 'react-router-dom'
import { ChevronRight, Info } from 'lucide-react'
import Container from '@/components/ui/Container'
import AccountSidebar from './AccountSidebar'
import { ROUTES } from '@/config/routes'

export default function AccountLayout({
  user,
  activeTab,
  onSelectTab,
  onSignOut,
  children,
}) {
  return (
    <>
      <section className="border-b border-wisteria/60 bg-lilac/30 py-8 sm:py-10">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-soft">
            <Link to={ROUTES.home} className="transition-colors hover:text-plum">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-ink">
              Account
            </span>
          </nav>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
                  Demo Member Dashboard
                </p>
                <span className="border border-wisteria bg-white px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                  In-Memory Session
                </span>
              </div>
              <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
                Welcome back, {user.firstName}
              </h1>
            </div>

            <p className="text-xs text-ink-soft">{user.email}</p>
          </div>

          <div className="mt-5 flex items-start gap-2.5 border border-wisteria/60 bg-white/80 px-4 py-3 text-xs leading-relaxed text-ink-soft">
            <Info size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-plum" />
            <p>
              Demonstration notice: your profile session stays in memory only, and demo orders
              below are browser-local receipts rather than authenticated server records.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:items-start lg:gap-12">
          <AccountSidebar
            activeTab={activeTab}
            onSelectTab={onSelectTab}
            onSignOut={onSignOut}
          />
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </>
  )
}
