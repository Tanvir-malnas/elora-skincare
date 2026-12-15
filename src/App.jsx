import { RouterProvider } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import router from '@/app/router'
import AuthProvider from '@/context/AuthProvider'
import CartProvider from '@/context/CartProvider'
import WishlistProvider from '@/context/WishlistProvider'

export default function App() {
  return (
    // reducedMotion="user" makes every animation respect the visitor's OS setting
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <RouterProvider router={router} />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </MotionConfig>
  )
}
