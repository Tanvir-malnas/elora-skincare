import { Link, useLocation, useParams } from 'react-router-dom'
import { Check, ChevronRight, PackageCheck } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import usePageTitle from '@/hooks/usePageTitle'
import { ROUTES, productPath } from '@/config/routes'
import { getDemoOrderById } from '@/services/orderService'
import { formatPrice } from '@/utils/formatPrice'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const location = useLocation()

  const stateOrder = location.state?.order
  const order =
    (orderId ? getDemoOrderById(orderId) : null) ??
    (stateOrder && (!orderId || stateOrder.orderId === orderId) ? stateOrder : null)

  usePageTitle(
    order ? `Order ${order.orderId}` : 'Order not found',
    order
      ? `Simulated ÉLORA demo order confirmation receipt for ${order.orderId}.`
      : 'The requested ÉLORA demo order confirmation could not be found.',
  )

  if (!order) {
    return (
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-xl border border-wisteria/70 bg-white p-8 text-center sm:p-12">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
            Confirmation Unavailable
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Order reference not found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
            We couldn’t locate a demo order confirmation for this URL. Place a simulated order from
            your shopping bag to view a confirmation receipt.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to={ROUTES.shop}>Continue Shopping</Button>
            <Button to={ROUTES.cart} variant="secondary">
              View Shopping Bag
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

  return (
    <>
      <section className="border-b border-wisteria/60 bg-lilac/35 py-10 sm:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-soft">
            <Link to={ROUTES.home} className="transition-colors hover:text-plum">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-ink">
              Order Confirmation
            </span>
          </nav>

          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center border border-plum bg-plum text-white">
                <Check size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
                  Simulated Demo Receipt
                </p>
                <h1 className="mt-1.5 font-display text-4xl text-ink sm:text-5xl">
                  Thank you for your demo order
                </h1>
                <p className="mt-2 text-sm text-ink-soft">
                  Reference <span className="font-medium text-ink">{order.orderId}</span> ·
                  Recorded on {formattedDate}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-12">
          {/* Purchased items snapshot */}
          <div className="border border-wisteria/70 bg-white p-6 sm:p-8">
            <h2 className="font-display text-3xl text-ink">Formulations in This Order</h2>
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

            <dl className="mt-5 space-y-2.5 border-t border-wisteria/60 pt-5 text-sm">
              <div className="flex items-center justify-between text-ink-soft">
                <dt>Subtotal</dt>
                <dd className="font-medium text-ink">{formatPrice(order.pricing.subtotal)}</dd>
              </div>

              {order.pricing.discount > 0 && (
                <div className="flex items-center justify-between text-plum">
                  <dt>
                    Discount
                    {order.pricing.couponCode ? ` (${order.pricing.couponCode})` : ''}
                  </dt>
                  <dd className="font-medium">−{formatPrice(order.pricing.discount)}</dd>
                </div>
              )}

              <div className="flex items-center justify-between text-ink-soft">
                <dt>Estimated shipping (demo)</dt>
                <dd className="font-medium text-ink">
                  {order.pricing.shipping === 0
                    ? 'Complimentary'
                    : formatPrice(order.pricing.shipping)}
                </dd>
              </div>

              <div className="flex items-baseline justify-between border-t border-wisteria/60 pt-4 text-ink">
                <dt className="font-display text-2xl">Demo Total</dt>
                <dd className="font-sans text-xl font-medium">
                  {formatPrice(order.pricing.total)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Illustrative delivery & actions */}
          <aside className="space-y-6 border border-wisteria/70 bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <PackageCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-plum" />
              <div>
                <h2 className="font-display text-2xl text-ink">Illustrative Delivery Info</h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                  {order.deliveryLabel} · {order.estimatedWindow}
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-wisteria/50 pt-4 text-xs leading-relaxed text-ink-soft">
              <p>
                <span className="font-medium text-ink">Payment method:</span> {order.paymentLabel}
              </p>
              <p>
                No real payment was processed, no physical shipment will be dispatched, and no
                personal address or contact details were saved.
              </p>
            </div>

            <div className="space-y-3 border-t border-wisteria/50 pt-5">
              <Button to={ROUTES.shop} className="w-full">
                Continue Shopping
              </Button>
              <Button to={ROUTES.accountOrders} variant="secondary" className="w-full">
                View Orders
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </>
  )
}
