import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Heart, Info, Sparkles } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import ProductGrid from '@/components/product/ProductGrid'
import AccountLayout from '@/components/account/AccountLayout'
import AccountOverview from '@/components/account/AccountOverview'
import OrderHistory from '@/components/account/OrderHistory'
import ProfileForm from '@/components/account/ProfileForm'
import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import useAuth from '@/hooks/useAuth'
import useCart from '@/hooks/useCart'
import useWishlist from '@/hooks/useWishlist'
import { ROUTES } from '@/config/routes'
import { DEMO_ACCOUNT } from '@/services/authService'
import { getProductByIdOrSlug } from '@/services/productService'
import {
  buildReorderPlan,
  formatReorderFeedback,
  getDemoOrders,
} from '@/services/orderService'

const VALID_TABS = new Set(['overview', 'orders', 'wishlist', 'profile'])

export default function Account({ initialTab = 'overview' }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { user, isSignedIn, signInWithDemoAccount, updateProfile, signOut } = useAuth()
  const { items: cartItems, itemCount, addItem } = useCart()
  const { ids: wishlistIds } = useWishlist()

  const [reorderStatus, setReorderStatus] = useState('')

  const queryTab = searchParams.get('tab')
  const activeTab =
    initialTab === 'orders'
      ? 'orders'
      : VALID_TABS.has(queryTab)
        ? queryTab
        : 'overview'

  usePageTitle(
    isSignedIn ? PAGE_SEO.account.title : 'Account Sign In',
    PAGE_SEO.account.description,
  )

  const orders = getDemoOrders()
  const wishlistProducts = useMemo(
    () => wishlistIds.map((id) => getProductByIdOrSlug(id)).filter(Boolean),
    [wishlistIds],
  )

  const handleSelectTab = (nextTab) => {
    setReorderStatus('')
    if (nextTab === 'orders') {
      navigate(ROUTES.accountOrders)
    } else if (nextTab === 'overview') {
      navigate(ROUTES.account)
    } else {
      navigate(`${ROUTES.account}?tab=${nextTab}`)
    }
  }

  const handleReorder = (order) => {
    const plan = buildReorderPlan(order, cartItems)
    for (const entry of plan.itemsToAdd) {
      addItem(entry.productId, entry.quantity)
    }
    setReorderStatus(formatReorderFeedback(plan))
  }

  if (!isSignedIn) {
    return (
      <Container className="py-14 sm:py-20">
        <div className="mx-auto max-w-2xl border border-wisteria/70 bg-white p-8 sm:p-12">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
            Account Access (Demo)
          </p>
          <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            Sign in to view your ÉLORA account
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
            Access your demo dashboard, review locally recorded order receipts, reorder past
            formulations and manage your in-memory member profile. Guest shopping and checkout remain
            available at any time.
          </p>

          <div className="mt-6 flex items-start gap-2.5 border border-wisteria/60 bg-mist/60 p-4 text-xs leading-relaxed text-ink-soft">
            <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-plum" />
            <p>
              Privacy &amp; demo limitation: ÉLORA uses a frontend-only demo session kept in
              memory. Any demo order receipts stored in this browser belong to the browser rather
              than an authenticated server account.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button to={ROUTES.login} state={{ from: ROUTES.account }}>
              Log in (Demo)
            </Button>
            <button
              type="button"
              onClick={signInWithDemoAccount}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-sm border border-plum bg-white px-6 text-sm font-medium tracking-wide text-plum transition-colors hover:bg-plum hover:text-white"
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>Use Demo Account ({DEMO_ACCOUNT.firstName})</span>
            </button>
            <Button to={ROUTES.shop} variant="link" className="px-2">
              Continue shopping
            </Button>
          </div>
        </div>
      </Container>
    )
  }

  return (
    <AccountLayout
      user={user}
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      onSignOut={signOut}
    >
      {activeTab === 'overview' && (
        <AccountOverview
          user={user}
          orders={orders}
          wishlistCount={wishlistProducts.length}
          bagCount={itemCount}
          onSelectTab={handleSelectTab}
          onReorder={handleReorder}
          reorderStatus={reorderStatus}
        />
      )}

      {activeTab === 'orders' && (
        <OrderHistory
          orders={orders}
          onReorder={handleReorder}
          reorderStatus={reorderStatus}
        />
      )}

      {activeTab === 'wishlist' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border border-wisteria/70 bg-white p-6 sm:p-8">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-plum">
                Saved Formulations
              </p>
              <h2 className="mt-1.5 font-display text-3xl text-ink">My Wishlist</h2>
            </div>
            <Button to={ROUTES.wishlist} variant="secondary" size="sm">
              Open Wishlist Page ({wishlistProducts.length})
            </Button>
          </div>

          {wishlistProducts.length > 0 ? (
            <ProductGrid products={wishlistProducts} columns="shop" showStockStatus />
          ) : (
            <div className="border border-wisteria/70 bg-white px-6 py-14 text-center">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-wisteria/70 bg-mist text-plum">
                <Heart size={20} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-3xl text-ink">Your wishlist is empty</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
                Save cleansers, serums and overnight balms while browsing the apothecary.
              </p>
              <div className="mt-6">
                <Button to={ROUTES.shop}>Explore Collection</Button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'profile' && (
        <ProfileForm key={user.id} user={user} onSave={updateProfile} />
      )}
    </AccountLayout>
  )
}
