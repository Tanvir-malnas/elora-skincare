import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import usePageTitle from '@/hooks/usePageTitle'
import { ROUTES } from '@/config/routes'

export default function NotFound() {
  usePageTitle('Page not found', 'The requested ÉLORA page could not be found.', {
    noIndex: true,
  })

  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto max-w-xl border border-wisteria/70 bg-white p-8 text-center sm:p-12">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
          404 · Page Unavailable
        </p>
        <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
          We couldn’t find the page you were looking for. It may have moved, or the address may be
          incorrect.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to={ROUTES.home}>Back to home</Button>
          <Button to={ROUTES.shop} variant="secondary">
            Browse skincare
          </Button>
        </div>
      </div>
    </Container>
  )
}
