import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import AccountStats from './AccountStats'
import OrderCard from './OrderCard'
import EmptyOrders from './EmptyOrders'
import ProductGrid from '@/components/product/ProductGrid'
import { ROUTES } from '@/config/routes'
import { BESTSELLERS } from '@/data/products'

export default function AccountOverview({
  user,
  orders,
  wishlistCount,
  bagCount,
  onSelectTab,
  onReorder,
  reorderStatus,
}) {
  const recentOrders = orders.slice(0, 2)
  const recommendations = BESTSELLERS.slice(0, 4)

  return (
    <div className="space-y-12">
      <div className="border border-wisteria/70 bg-white p-6 sm:p-8">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-plum">
          Account Overview
        </p>
        <h2 className="mt-2 font-display text-3xl text-ink">
          Calm essentials for {user.displayName}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          Review locally recorded demo orders, revisit your saved wishlist formulations, or update
          your in-memory demo profile details.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button to={ROUTES.shop} size="sm">
            <span>Explore Collection</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Button>
          <Button to={ROUTES.cart} variant="secondary" size="sm">
            Shopping Bag ({bagCount})
          </Button>
          <Button to={ROUTES.wishlist} variant="secondary" size="sm">
            Wishlist ({wishlistCount})
          </Button>
        </div>
      </div>

      <AccountStats
        ordersCount={orders.length}
        wishlistCount={wishlistCount}
        bagCount={bagCount}
        onSelectTab={onSelectTab}
      />

      {/* Recent orders */}
      <section aria-labelledby="overview-recent-orders">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="overview-recent-orders" className="font-display text-3xl text-ink">
            Recent Demo Orders
          </h2>
          {orders.length > 0 && (
            <button
              type="button"
              onClick={() => onSelectTab('orders')}
              className="cursor-pointer text-xs uppercase tracking-[0.14em] text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
            >
              View all orders ({orders.length})
            </button>
          )}
        </div>

        {reorderStatus && (
          <div
            role="status"
            aria-live="polite"
            className="mb-4 flex flex-wrap items-center justify-between gap-3 border border-plum/40 bg-white px-4 py-3 text-xs text-ink"
          >
            <span>{reorderStatus}</span>
            <Button to={ROUTES.cart} variant="link" className="text-xs">
              View Shopping Bag
            </Button>
          </div>
        )}

        {recentOrders.length > 0 ? (
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <OrderCard key={order.orderId} order={order} onReorder={onReorder} />
            ))}
          </div>
        ) : (
          <EmptyOrders />
        )}
      </section>

      {/* Recommended products */}
      <section aria-labelledby="overview-recommendations">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="overview-recommendations" className="font-display text-3xl text-ink">
            Recommended For Your Ritual
          </h2>
          <Button to={ROUTES.shop} variant="link" className="text-xs uppercase tracking-[0.14em]">
            Shop all skincare
          </Button>
        </div>

        <ProductGrid products={recommendations} columns="shelf" />
      </section>
    </div>
  )
}
