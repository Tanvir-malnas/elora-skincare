// One place for every URL in the app. Change a path here, it changes everywhere.
export const ROUTES = {
  home: '/',
  shop: '/shop',
  product: '/product/:productId',
  cart: '/cart',
  wishlist: '/wishlist',
  checkout: '/checkout',
  orderConfirmation: '/order-confirmation',
  orderConfirmationDetail: '/order-confirmation/:orderId',
  login: '/login',
  register: '/register',
  account: '/account',
  accountOrders: '/account/orders',
  accountOrderDetail: '/account/orders/:orderId',
  faq: '/faq',
  styleGuide: '/style-guide',
}

export const productPath = (productId) => `/product/${productId}`
export const orderConfirmationPath = (orderId) =>
  `/order-confirmation/${encodeURIComponent(orderId)}`
export const accountOrderPath = (orderId) =>
  `/account/orders/${encodeURIComponent(orderId)}`
