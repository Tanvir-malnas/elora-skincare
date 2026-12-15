import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SkipLink from './SkipLink'
import AnnouncementBar from './AnnouncementBar'
import Navbar from './Navbar'
import Footer from './Footer'
import CartDrawer from '@/components/cart/CartDrawer'
import useCart from '@/hooks/useCart'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const { closeDrawer } = useCart()
  const mainRef = useRef(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    closeDrawer()
  }, [pathname, closeDrawer])

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <AnnouncementBar />
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
