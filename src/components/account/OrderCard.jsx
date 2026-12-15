import { RotateCcw } from 'lucide-react'
import Button from '@/components/ui/Button'
import OrderStatus from './OrderStatus'
import { accountOrderPath } from '@/config/routes'
import { formatPrice } from '@/utils/formatPrice'

export default function OrderCard({ order, onReorder }) {
  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  const totalUnits = order.items.reduce((sum, item) => sum + item.quantity, 0)
  const visibleThumbs = order.items.slice(0, 3)
  const extraItemsCount = Math.max(0, order.items.length - visibleThumbs.length)

  return (
    <article className="border border-wisteria/70 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-wisteria/50 pb-4">
        <div>
          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            Demo Order · {formattedDate}
          </p>
          <h3 className="mt-1 font-display text-2xl text-ink">{order.orderId}</h3>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <OrderStatus status={order.status} showSimulatedTag />
          <p className="font-sans text-base font-medium text-ink">
            {formatPrice(order.pricing.total)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="flex items-center gap-2">
            {visibleThumbs.map((item) => (
              <div
                key={item.productId}
                className="h-16 w-12 shrink-0 overflow-hidden border border-wisteria/60 bg-mist"
              >
                {item.imageSrc && (
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            ))}
            {extraItemsCount > 0 && (
              <span className="inline-flex h-16 w-10 items-center justify-center border border-wisteria/60 bg-mist text-xs font-medium text-ink-soft">
                +{extraItemsCount}
              </span>
            )}
          </div>

          <div className="min-w-0 text-xs leading-relaxed text-ink-soft">
            <p className="font-medium text-ink">
              {totalUnits} {totalUnits === 1 ? 'formulation' : 'formulations'}
            </p>
            <p className="mt-0.5 line-clamp-2">
              {order.items.map((item) => `${item.name} × ${item.quantity}`).join(', ')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            to={accountOrderPath(order.orderId)}
            variant="secondary"
            size="sm"
            className="text-xs uppercase tracking-[0.12em]"
          >
            View Details
          </Button>
          <button
            type="button"
            onClick={() => onReorder(order)}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-plum px-4 text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-plum-deep"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Reorder</span>
          </button>
        </div>
      </div>
    </article>
  )
}
