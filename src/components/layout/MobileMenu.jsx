import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Wordmark from './Wordmark'
import useCart from '@/hooks/useCart'
import useWishlist from '@/hooks/useWishlist'
import useAuth from '@/hooks/useAuth'
import { NAV_LINKS } from '@/config/site'
import { ROUTES } from '@/config/routes'

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'

export default function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null)
  const { itemCount } = useCart()
  const { count: wishlistCount } = useWishlist()
  const { user, isSignedIn } = useAuth()

  const extraLinks = [
    { label: wishlistCount > 0 ? `Wishlist (${wishlistCount})` : 'Wishlist', to: ROUTES.wishlist },
    {
      label: isSignedIn ? `Account (${user.firstName})` : 'Log in / Account',
      to: isSignedIn ? ROUTES.account : ROUTES.login,
    },
    { label: itemCount > 0 ? `Shopping Bag (${itemCount})` : 'Shopping Bag', to: ROUTES.cart },
  ]

  useEffect(() => {
    if (!open) return undefined

    const panel = panelRef.current
    const previouslyFocused = document.activeElement
    panel?.querySelector(FOCUSABLE)?.focus()
    document.body.style.overflow = 'hidden'

    // Escape closes; Tab is kept inside the menu while it is open.
    const onKeyDown = (event) => {
      if (event.key === 'Escape') return onClose()
      if (event.key !== 'Tab' || !panel) return
      const items = panel.querySelectorAll(FOCUSABLE)
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            className="fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-sm flex-col bg-mist px-6 py-5"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <Wordmark className="text-xl" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="-mr-2 cursor-pointer p-2 text-ink"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Main" className="mt-12 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={onClose}
                  className="py-2 font-display text-4xl text-ink transition-colors hover:text-plum"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <nav aria-label="Account" className="mt-auto flex flex-col gap-3 border-t border-wisteria/60 pt-6">
              {extraLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={onClose}
                  className="text-ink-soft transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
