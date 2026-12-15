import Container from '@/components/ui/Container'

export default function PageLoader() {
  return (
    <Container className="py-16 sm:py-24">
      <div
        role="status"
        aria-live="polite"
        className="mx-auto flex max-w-md flex-col items-center border border-wisteria/50 bg-white/80 px-8 py-12 text-center"
      >
        <span className="font-display text-2xl tracking-[0.28em] text-ink">ÉLORA</span>
        <span className="mt-3 h-[2px] w-16 overflow-hidden bg-lilac">
          <span className="block h-full w-1/2 animate-pulse bg-plum" />
        </span>
        <span className="sr-only">Loading page</span>
      </div>
    </Container>
  )
}
