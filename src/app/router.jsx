import { Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import RouteErrorBoundary from '@/components/common/RouteErrorBoundary'
import PageLoader from '@/components/common/PageLoader'
import { ROUTES } from '@/config/routes'
import Home from '@/pages/Home'
import {
  Account,
  Cart,
  Checkout,
  FAQ,
  Login,
  NotFound,
  OrderConfirmation,
  OrderDetail,
  ProductDetail,
  Register,
  Shop,
  StyleGuide,
  Wishlist,
} from './lazyPages'

function withSuspense(node) {
  return (
    <RouteErrorBoundary>
      <Suspense fallback={<PageLoader />}>{node}</Suspense>
    </RouteErrorBoundary>
  )
}

// Home renders eagerly for fast initial paint; secondary routes load on demand.
const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: ROUTES.home, element: <RouteErrorBoundary><Home /></RouteErrorBoundary> },
      { path: ROUTES.shop, element: withSuspense(<Shop />) },
      { path: ROUTES.product, element: withSuspense(<ProductDetail />) },
      { path: ROUTES.cart, element: withSuspense(<Cart />) },
      { path: ROUTES.wishlist, element: withSuspense(<Wishlist />) },
      { path: ROUTES.checkout, element: withSuspense(<Checkout />) },
      { path: ROUTES.orderConfirmation, element: withSuspense(<OrderConfirmation />) },
      { path: ROUTES.orderConfirmationDetail, element: withSuspense(<OrderConfirmation />) },
      { path: ROUTES.login, element: withSuspense(<Login />) },
      { path: ROUTES.register, element: withSuspense(<Register />) },
      { path: ROUTES.account, element: withSuspense(<Account />) },
      { path: ROUTES.accountOrders, element: withSuspense(<Account initialTab="orders" />) },
      { path: ROUTES.accountOrderDetail, element: withSuspense(<OrderDetail />) },
      { path: ROUTES.faq, element: withSuspense(<FAQ />) },
      { path: ROUTES.styleGuide, element: withSuspense(<StyleGuide />) },
      { path: '*', element: withSuspense(<NotFound />) },
    ],
  },
])

export default router
