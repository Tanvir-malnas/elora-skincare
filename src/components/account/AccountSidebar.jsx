import { Heart, LayoutDashboard, LogOut, Package, User } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'My Wishlist', icon: Heart },
  { id: 'profile', label: 'Profile Details', icon: User },
]

export default function AccountSidebar({ activeTab, onSelectTab, onSignOut }) {
  return (
    <>
      {/* Mobile compact navigation */}
      <nav aria-label="Account sections" className="lg:hidden">
        <div className="flex flex-wrap gap-2 border-b border-wisteria/60 pb-4">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'border-plum bg-plum text-white'
                    : 'border-wisteria/70 bg-white text-ink hover:border-plum hover:text-plum'
                }`}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            )
          })}

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-wisteria/70 bg-mist px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <LogOut size={14} aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Desktop sidebar */}
      <aside aria-label="Account navigation" className="hidden lg:sticky lg:top-24 lg:block">
        <div className="border border-wisteria/70 bg-white p-3">
          <nav aria-label="Account sections" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'bg-plum text-white'
                      : 'text-ink hover:bg-mist hover:text-plum'
                  }`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="mt-3 border-t border-wisteria/50 pt-3">
            <button
              type="button"
              onClick={onSignOut}
              className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-xs font-medium uppercase tracking-[0.14em] text-ink-soft transition-colors hover:bg-mist hover:text-ink"
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
