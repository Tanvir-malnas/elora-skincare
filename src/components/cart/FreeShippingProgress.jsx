import { Check, Truck } from 'lucide-react'
import { SHIPPING_POLICY } from '@/config/site'
import { formatPrice } from '@/utils/formatPrice'

export default function FreeShippingProgress({
  discountedSubtotal,
  remaining,
  progress,
  qualifies,
  compact = false,
}) {
  return (
    <div
      className={`border border-wisteria/60 bg-white ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex items-start gap-2.5">
        <span
          className={`mt-0.5 inline-flex shrink-0 items-center justify-center border border-wisteria/60 ${
            qualifies ? 'bg-plum text-white border-plum' : 'bg-mist text-plum'
          } ${compact ? 'h-6 w-6' : 'h-7 w-7'}`}
        >
          {qualifies ? (
            <Check size={compact ? 13 : 14} aria-hidden="true" />
          ) : (
            <Truck size={compact ? 13 : 14} aria-hidden="true" />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <p className={`text-ink ${compact ? 'text-xs' : 'text-sm'}`}>
            {qualifies ? (
              <span className="font-medium">
                You’ve unlocked complimentary standard shipping.
              </span>
            ) : (
              <>
                Add{' '}
                <span className="font-medium text-plum">{formatPrice(remaining)}</span>{' '}
                more for complimentary delivery (orders ≥{' '}
                {formatPrice(SHIPPING_POLICY.freeThreshold)}).
              </>
            )}
          </p>

          <div
            role="progressbar"
            aria-label="Free shipping progress"
            aria-valuemin={0}
            aria-valuemax={SHIPPING_POLICY.freeThreshold}
            aria-valuenow={Math.min(SHIPPING_POLICY.freeThreshold, discountedSubtotal)}
            className="mt-2.5 h-1.5 w-full overflow-hidden bg-lilac/70"
          >
            <div
              className="h-full bg-plum transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {!compact && (
            <p className="mt-2 text-[11px] text-ink-soft">
              Demo shipping policy: complimentary above{' '}
              {formatPrice(SHIPPING_POLICY.freeThreshold)}, otherwise{' '}
              {formatPrice(SHIPPING_POLICY.standardRate)}.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
