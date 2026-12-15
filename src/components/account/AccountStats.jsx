import { Heart, Package, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/config/routes'

export default function AccountStats({
  ordersCount,
  wishlistCount,
  bagCount,
  onSelectTab,
}) {
  const stats = [
    {
      id: 'orders',
      label: 'Demo Orders',
      value: ordersCount,
      note: ordersCount === 1 ? 'Local demo receipt' : 'Local demo receipts',
      icon: Package,
      onClick: () => onSelectTab('orders'),
    },
    {
      id: 'wishlist',
      label: 'Saved Wishlist',
      value: wishlistCount,
      note: wishlistCount === 1 ? 'Saved formulation' : 'Saved formulations',
      icon: Heart,
      onClick: () => onSelectTab('wishlist'),
    },
    {
      id: 'bag',
      label: 'Shopping Bag',
      value: bagCount,
      note: bagCount === 1 ? 'Item in bag' : 'Items in bag',
      icon: ShoppingBag,
      to: ROUTES.cart,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon
        const inner = (
          <>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-soft">
                {stat.label}
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center border border-wisteria/60 bg-mist text-plum">
                <Icon size={15} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-display text-4xl text-ink">{stat.value}</p>
            <p className="mt-1 text-xs text-ink-soft">{stat.note}</p>
          </>
        )

        if (stat.to) {
          return (
            <Link
              key={stat.id}
              to={stat.to}
              className="block border border-wisteria/70 bg-white p-5 transition-colors hover:border-plum"
            >
              {inner}
            </Link>
          )
        }

        return (
          <button
            key={stat.id}
            type="button"
            onClick={stat.onClick}
            className="block w-full cursor-pointer border border-wisteria/70 bg-white p-5 text-left transition-colors hover:border-plum"
          >
            {inner}
          </button>
        )
      })}
    </div>
  )
}
