import { Package } from 'lucide-react'
import Button from '@/components/ui/Button'
import { ROUTES } from '@/config/routes'

export default function EmptyOrders({ hasFilter = false, onResetFilter }) {
  return (
    <div className="border border-wisteria/70 bg-white px-6 py-14 text-center sm:px-10">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-wisteria/70 bg-mist text-plum">
        <Package size={21} strokeWidth={1.6} aria-hidden="true" />
      </span>

      <h3 className="mt-5 font-display text-3xl text-ink">
        {hasFilter ? 'No matching demo orders' : 'No demo orders yet'}
      </h3>
      <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-ink-soft">
        {hasFilter
          ? 'No locally stored demo orders match your search or status filter.'
          : 'Orders placed through the simulated checkout will appear here as browser-local demo receipts.'}
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {hasFilter && onResetFilter && (
          <Button onClick={onResetFilter} variant="secondary">
            Clear filters
          </Button>
        )}
        <Button to={ROUTES.shop}>Continue Shopping</Button>
      </div>
    </div>
  )
}
