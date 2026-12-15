import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ChevronRight, Printer, RotateCcw } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import OrderStatus from '@/components/account/OrderStatus'
import OrderTimeline from '@/components/account/OrderTimeline'
import usePageTitle from '@/hooks/usePageTitle'
import useCart from '@/hooks/useCart'
import { ROUTES, productPath } from '@/config/routes'
import {
  buildReorderPlan,
  formatReorderFeedback,
  getDemoOrderById,
} from '@/services/orderService'
import { formatPrice } from '@/utils/formatPrice'

export default function OrderDetail() {
  const { orderId } = useParams()
  const { items: cartItems, addItem } = useCart()
  const [reorderFeedback, setReorderFeedback] = useState('')

  const order = getDemoOrderById(orderId)

  usePageTitle(
    order ? `Order ${order.orderId}` : 'Order not found',
    order
      ? `Demo order details and simulated fulfillment timeline for ${order.orderId}.`
      : 'The requested ÉLORA demo order could not be found.',
  )

  if (!order) {
    return (
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-xl border border-wisteria/70 bg-white p-8 text-center sm:p-12">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
            Order Unavailable
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Demo order not found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
            We couldn’t find a locally saved demo order matching “{orderId}”. Orders are stored
            in this browser only.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to={ROUTES.accountOrders}>Back to Orders</Button>
            <Button to={ROUTES.shop} variant="secondary">
              Continue Shopping
            </Button>
          </div>
        </div>
      </Container>
    )
  }

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const handleReorder = () => {
    const plan = buildReorderPlan(order, cartItems)
    for (const entry of plan.itemsToAdd) {
      addItem(entry.productId, entry.quantity)
    }
    setReorderFeedback(formatReorderFeedback(plan))
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <>
      <section className="border-b border-wisteria/60 bg-lilac/30 py-8 sm:py-10">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-ink-soft print:hidden"
          >
            <Link to={ROUTES.home} className="transition-colors hover:text-plum">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to={ROUTES.account} className="transition-colors hover:text-plum">
              Account
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to={ROUTES.accountOrders} className="transition-colors hover:text-plum">
              Orders
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-ink">
              {order.orderId}
            </span>
          </nav>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
                Demo Order Receipt
              </p>
              <h1 className="mt-1.5 font-display text-4xl text-ink sm:text-5xl">
                {order.orderId}
              </h1>
              <p className="mt-2 text-sm text-ink-soft">Recorded on {formattedDate}</p>
            </div>

            <OrderStatus status={order.status} showSimulatedTag />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
            <Button to={ROUTES.accountOrders} variant="secondary" size="sm">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Orders</span>
            </Button>

            <button
              type="button"
              onClick={handleReorder}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-sm bg-plum px-5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-plum-deep"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reorder Items</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-sm border border-wisteria bg-white px-5 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-plum hover:text-plum"
            >
              <Printer size={14} aria-hidden="true" />
              <span>Print Demo Receipt</span>
            </button>
          </div>
        </Container>
      </section>

      <Container className="space-y-8 py-10 sm:py-14">
        {reorderFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-3 border border-plum/40 bg-white px-4 py-3 text-xs text-ink print:hidden"
          >
            <span>{reorderFeedback}</span>
            <Link
              to={ROUTES.cart}
              className="font-medium text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
            >
              View Shopping Bag
            </Link>
          </div>
        )}

        <OrderTimeline order={order} />

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-12">
          {/* Historical items snapshot */}
          <div className="border border-wisteria/70 bg-white p-6 sm:p-8">
            <h2 className="font-display text-3xl text-ink">Purchased Formulations</h2>
            <p className="mt-1 text-xs text-ink-soft">
              Historical unit prices recorded at the time this demo order was placed.
            </p>

            <ul className="mt-5 divide-y divide-wisteria/50">
              {order.items.map((item) => (
                <li key={item.productId} className="flex items-center gap-4 py-4 first:pt-0">
                  <Link
                    to={productPath(item.productId)}
                    className="h-20 w-16 shrink-0 overflow-hidden border border-wisteria/60 bg-mist"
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
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      to={productPath(item.productId)}
                      className="font-display text-xl text-ink transition-colors hover:text-plum"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink-soft">
                      {item.volume} · Qty {item.quantity} × {formatPrice(item.unitPrice)}
                    </p>
                  </div>

                  <span className="text-sm font-medium text-ink">
                    {formatPrice(item.lineSubtotal)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing & payment summary */}
          <aside className="border border-wisteria/70 bg-white p-6 sm:p-8">
            <h2 className="font-display text-3xl text-ink">Receipt Summary</h2>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between text-ink-soft">
                <dt>Subtotal</dt>
                <dd className="font-medium text-ink">{formatPrice(order.pricing.subtotal)}</dd>
              </div>

              {order.pricing.discount > 0 && (
                <div className="flex items-center justify-between text-plum">
                  <dt>
                    Coupon Discount
                    {order.pricing.couponCode ? ` (${order.pricing.couponCode})` : ''}
                  </dt>
                  <dd className="font-medium">−{formatPrice(order.pricing.discount)}</dd>
                </div>
              )}

              <div className="flex items-center justify-between text-ink-soft">
                <dt>Shipping (demo)</dt>
                <dd className="font-medium text-ink">
                  {order.pricing.shipping === 0
                    ? 'Complimentary'
                    : formatPrice(order.pricing.shipping)}
                </dd>
              </div>

              <div className="flex items-baseline justify-between border-t border-wisteria/60 pt-4 text-ink">
                <dt className="font-display text-2xl">Final Total</dt>
                <dd className="font-sans text-xl font-medium">
                  {formatPrice(order.pricing.total)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2 border-t border-wisteria/50 pt-5 text-xs leading-relaxed text-ink-soft">
              <p>
                <span className="font-medium text-ink">Simulated payment:</span>{' '}
                {order.paymentLabel}
              </p>
              <p>
                <span className="font-medium text-ink">Delivery estimate:</span>{' '}
                {order.deliveryLabel} ({order.estimatedWindow})
              </p>
              <p className="pt-1">
                Browser-local demo receipt only. No personal contact details, shipping addresses or
                real payment records are stored.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </>
  )
}
