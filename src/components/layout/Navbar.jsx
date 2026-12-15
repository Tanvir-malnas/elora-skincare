import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import Container from '@/components/ui/Container'
import Wordmark from './Wordmark'
import MobileMenu from './MobileMenu'
import SearchBar from './SearchBar'
import useCart from '@/hooks/useCart'
import useWishlist from '@/hooks/useWishlist'
import useAuth from '@/hooks/useAuth'
import { NAV_LINKS } from '@/config/site'
import { ROUTES } from '@/config/routes'

const iconClasses =
  'relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-ink transition-colors duration-200 hover:bg-lilac/40 hover:text-plum'

function IconLink({ to, label, count = 0, children }) {
  const description = count > 0 ? `${label}, ${count} ${count === 1 ? 'item' : 'items'}` : label
  return (
    <Link to={to} aria-label={description} className={iconClasses}>
      {children}
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.75, opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-hidden="true"
            className="absolute right-0 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-sm bg-plum px-1 text-[10px] font-medium leading-none text-white"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  )
}

export default function Navbar() {
  const { pathname, search, hash } = useLocation()
  const { itemCount, drawerOpen, openDrawer } = useCart()
  const { count: wishlistCount } = useWishlist()
  const { user, isSignedIn } = useAuth()
  const [scrolled, setScrolled] = useState(false)

  // Track the route where each panel was opened so navigation closes it automatically.
  const [menuOpenOn, setMenuOpenOn] = useState(null)
  const [searchOpenOn, setSearchOpenOn] = useState(null)
  const routeKey = `${pathname}${search}${hash}`
  const menuOpen = menuOpenOn === routeKey
  const searchOpen = searchOpenOn === routeKey

  const closeMenu = useCallback(() => setMenuOpenOn(null), [])
  const closeSearch = useCallback(() => setSearchOpenOn(null), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to) => {
    if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1)
    return `${pathname}${search}` === to
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
          scrolled
            ? 'border-wisteria/80 bg-mist/95 backdrop-blur-md'
            : 'border-wisteria/60 bg-mist'
        }`}
      >
        <Container className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: menu button on mobile/tablet, links on desktop */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpenOn(routeKey)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={`${iconClasses} -ml-2 lg:hidden`}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
            <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  aria-current={isActive(link.to) ? 'page' : undefined}
                  className={`relative whitespace-nowrap py-1 text-[13px] uppercase tracking-[0.12em] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-plum after:transition-transform after:duration-300 hover:text-plum hover:after:scale-x-100 ${
                    isActive(link.to)
                      ? 'text-plum after:scale-x-100'
                      : 'text-ink after:scale-x-0'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Centre: brand */}
          <Wordmark className="text-xl sm:text-2xl" />

          {/* Right: utilities */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => setSearchOpenOn(searchOpen ? null : routeKey)}
              aria-label="Search products"
              aria-expanded={searchOpen}
              className={iconClasses}
            >
              <Search size={20} aria-hidden="true" />
            </button>
            <span className="hidden sm:inline-flex">
              <IconLink to={ROUTES.wishlist} label="Wishlist" count={wishlistCount}>
                <Heart size={20} aria-hidden="true" />
              </IconLink>
            </span>
            <span className="hidden sm:inline-flex">
              <Link
                to={isSignedIn ? ROUTES.account : ROUTES.login}
                aria-label={isSignedIn ? `Account (${user.firstName})` : 'Log in or account'}
                className={iconClasses}
              >
                <User size={20} aria-hidden="true" />
                {isSignedIn && (
                  <span
                    aria-hidden="true"
                    className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-plum"
                  />
                )}
              </Link>
            </span>
            <button
              type="button"
              onClick={openDrawer}
              aria-expanded={drawerOpen}
              aria-label={
                itemCount > 0
                  ? `Open shopping bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`
                  : 'Open shopping bag'
              }
              className={iconClasses}
            >
              <ShoppingBag size={20} aria-hidden="true" />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.75, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    aria-hidden="true"
                    className="absolute right-0 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-sm bg-plum px-1 text-[10px] font-medium leading-none text-white"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </Container>

        <AnimatePresence initial={false}>
          {searchOpen && (
            <motion.div
              key="search"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <SearchBar onClose={closeSearch} />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
