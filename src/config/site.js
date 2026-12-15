import { ROUTES } from './routes'

export const SITE = {
  name: 'ÉLORA',
  tagline: 'Calm Skin. Confident You.',
  demoNotice:
    'ÉLORA is a demo storefront. Products, accounts and checkout use mock data, and no payments are processed.',
}

// Query strings (?sort=..., ?category=..., ?concern=...) are read by the Shop page.
export const NAV_LINKS = [
  { label: 'Shop', to: ROUTES.shop },
  { label: 'Bestsellers', to: `${ROUTES.shop}?sort=bestselling` },
  { label: 'New arrivals', to: `${ROUTES.shop}?sort=newest` },
  { label: 'Ritual', to: '/#ritual' },
]

export const FOOTER_GROUPS = [
  {
    title: 'Collections',
    links: [
      { label: 'All skincare', to: ROUTES.shop },
      { label: 'Cleansers & Mists', to: `${ROUTES.shop}?category=cleansers` },
      { label: 'Serums', to: `${ROUTES.shop}?category=serums` },
      { label: 'Moisturisers', to: `${ROUTES.shop}?category=moisturisers` },
      { label: 'Night Care', to: `${ROUTES.shop}?category=night-care` },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Bestsellers', to: `${ROUTES.shop}?sort=bestselling` },
      { label: 'New arrivals', to: `${ROUTES.shop}?sort=newest` },
      { label: '3-Step Ritual', to: '/#ritual' },
      { label: 'Skin Concerns', to: '/#concerns' },
      { label: 'FAQs', to: ROUTES.faq },
    ],
  },
  {
    title: 'Your account',
    links: [
      { label: 'Wishlist', to: ROUTES.wishlist },
      { label: 'Shopping Bag', to: ROUTES.cart },
      { label: 'Account', to: ROUTES.account },
      { label: 'Log in', to: ROUTES.login },
      { label: 'Create account', to: ROUTES.register },
    ],
  },
]

export const STORAGE_KEYS = {
  cart: 'elora.cart.v1',
  wishlist: 'elora.wishlist.v1',
  recentlyViewed: 'elora.recentlyViewed.v1',
  coupon: 'elora.coupon.v1',
  demoOrders: 'elora.demoOrders.v1',
}

export const SHIPPING_POLICY = {
  freeThreshold: 2999,
  standardRate: 149,
  demoNote:
    'Illustrative demo policy: complimentary standard delivery across India on orders of ₹2,999 or more; ₹149 below threshold.',
}

export const DEMO_COUPONS = {
  ELORA10: {
    code: 'ELORA10',
    percent: 10,
    label: '10% off ritual preview',
  },
  WELCOME15: {
    code: 'WELCOME15',
    percent: 15,
    label: '15% off welcome preview',
  },
}
