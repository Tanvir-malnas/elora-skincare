import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import FreeShippingProgress from '@/components/cart/FreeShippingProgress'
import CartItemRow from '@/components/cart/CartItemRow'
import CartSummary from '@/components/cart/CartSummary'
import EmptyCart from '@/components/cart/EmptyCart'
import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import useCart from '@/hooks/useCart'
import useWishlist from '@/hooks/useWishlist'
import { ROUTES } from '@/config/routes'

export default function Cart() {
  usePageTitle(PAGE_SEO.cart.title, PAGE_SEO.cart.description)
  const {
    detailedItems,
    itemCount,
    pricing,
    appliedCoupon,
    setQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useCart()
  const { has: hasInWishlist, toggle: toggleWishlist } = useWishlist()
  const [statusMessage, setStatusMessage] = useState('')

  const handleRemove = (product) => {
    removeItem(product.id)
    setStatusMessage(`Removed ${product.name} from your shopping bag.`)
  }

  const handleMoveToWishlist = (product) => {
    const alreadySaved = hasInWishlist(product.id)
    if (!alreadySaved) {
      toggleWishlist(product.id)
    }
    removeItem(product.id)
    setStatusMessage(
      alreadySaved
        ? `Removed ${product.name} from bag (already saved in your wishlist).`
        : `Moved ${product.name} to your wishlist.`,
    )
  }

  return (
    <>
      <section className="border-b border-wisteria/60 bg-lilac/30 py-8 sm:py-10">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-soft">
            <Link to={ROUTES.home} className="transition-colors hover:text-plum">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-ink">
              Shopping Bag
            </span>
          </nav>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
                ÉLORA Selection
              </p>
              <h1 className="mt-1.5 font-display text-4xl text-ink sm:text-5xl">
                Your Shopping Bag
              </h1>
            </div>

            {detailedItems.length > 0 && (
              <p className="text-sm text-ink-soft">
                <span className="font-medium text-ink">{itemCount}</span>{' '}
                {itemCount === 1 ? 'item' : 'items'}
              </p>
            )}
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center justify-between gap-4 border border-wisteria bg-white px-4 py-3 text-xs text-ink"
          >
            <span>{statusMessage}</span>
            <Link
              to={ROUTES.wishlist}
              className="shrink-0 font-medium text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
            >
              View wishlist
            </Link>
          </div>
        )}

        {detailedItems.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-12">
            {/* Left: bag items */}
            <div className="space-y-5">
              <FreeShippingProgress
                discountedSubtotal={pricing.discountedSubtotal}
                remaining={pricing.remainingForFreeShipping}
                progress={pricing.freeShippingProgress}
                qualifies={pricing.qualifiesForFreeShipping}
              />

              <div className="space-y-4">
                {detailedItems.map((item) => (
                  <CartItemRow
                    key={item.productId}
                    item={item}
                    inWishlist={hasInWishlist(item.productId)}
                    onQuantityChange={(productId, qty) => {
                      setQuantity(productId, qty)
                      setStatusMessage('')
                    }}
                    onRemove={handleRemove}
                    onMoveToWishlist={handleMoveToWishlist}
                  />
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <Button to={ROUTES.shop} variant="link" className="text-xs uppercase tracking-[0.14em]">
                  ← Continue shopping
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    clearCart()
                    setStatusMessage('Cleared all items from your shopping bag.')
                  }}
                  className="cursor-pointer text-xs text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  Clear shopping bag
                </button>
              </div>
            </div>

            {/* Right: sticky summary */}
            <CartSummary
              itemCount={itemCount}
              pricing={pricing}
              appliedCoupon={appliedCoupon}
              onApplyCoupon={applyCoupon}
              onRemoveCoupon={removeCoupon}
            />
          </div>
        )}
      </Container>
    </>
  )
}
