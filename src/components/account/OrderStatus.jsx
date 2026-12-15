import { normalizeOrderStatus } from '@/services/orderService'

const STATUS_STYLES = {
  'Order Confirmed': 'border-plum/50 bg-mist text-plum',
  Processing: 'border-wisteria bg-lilac/50 text-ink',
  Packed: 'border-wisteria bg-lilac/70 text-ink',
  Shipped: 'border-plum bg-plum/10 text-ink',
  Delivered: 'border-ink bg-ink text-white',
}

export default function OrderStatus({ status, showSimulatedTag = false }) {
  const label = normalizeOrderStatus(status)
  const style = STATUS_STYLES[label] ?? STATUS_STYLES['Order Confirmed']

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`inline-flex items-center rounded-sm border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] ${style}`}
      >
        {label}
      </span>
      {showSimulatedTag && (
        <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">
          Simulated
        </span>
      )}
    </span>
  )
}
