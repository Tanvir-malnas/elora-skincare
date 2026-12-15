import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import OrderCard from './OrderCard'
import EmptyOrders from './EmptyOrders'
import { ORDER_STATUS_STEPS, filterDemoOrders } from '@/services/orderService'
import { ROUTES } from '@/config/routes'

export default function OrderHistory({ orders, onReorder, reorderStatus }) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredOrders = useMemo(
    () => filterDemoOrders(orders, { query, status: statusFilter }),
    [orders, query, statusFilter],
  )

  const hasFilter = query.trim().length > 0 || statusFilter !== 'all'

  const resetFilters = () => {
    setQuery('')
    setStatusFilter('all')
  }

  return (
    <div className="space-y-6">
      <div className="border border-wisteria/70 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-plum">
              Order History
            </p>
            <h2 className="mt-1.5 font-display text-3xl text-ink">Your Demo Orders</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
              Sorted newest first. Stored locally in this browser only — no server order history
              exists.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">
            {filteredOrders.length} {filteredOrders.length === 1 ? 'order' : 'orders'}
          </p>
        </div>

        {orders.length > 0 && (
          <div className="mt-6 grid gap-3 border-t border-wisteria/50 pt-5 sm:grid-cols-[1fr_200px]">
            <div className="relative flex items-center">
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 text-ink-soft"
              />
              <label htmlFor="orders-search-input" className="sr-only">
                Search orders by reference or product name
              </label>
              <input
                id="orders-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by reference (ELR-...) or product"
                className="h-10 w-full rounded-sm border border-wisteria bg-mist/40 pl-9 pr-9 text-xs text-ink placeholder:text-ink-soft/75 focus:border-plum focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear order search"
                  className="absolute right-2 cursor-pointer p-1 text-ink-soft hover:text-ink"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            <div>
              <label htmlFor="orders-status-filter" className="sr-only">
                Filter orders by status
              </label>
              <select
                id="orders-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-sm border border-wisteria bg-white px-3 text-xs text-ink focus:border-plum focus:outline-none"
              >
                <option value="all">All simulated statuses</option>
                {ORDER_STATUS_STEPS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {reorderStatus && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 border border-plum/40 bg-white px-4 py-3 text-xs text-ink"
        >
          <span>{reorderStatus}</span>
          <Button to={ROUTES.cart} variant="link" className="text-xs">
            View Shopping Bag
          </Button>
        </div>
      )}

      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard key={order.orderId} order={order} onReorder={onReorder} />
          ))}
        </div>
      ) : (
        <EmptyOrders hasFilter={hasFilter} onResetFilter={resetFilters} />
      )}
    </div>
  )
}
