import { ROUTES } from './routes'
import { SITE } from './site'

export const PRODUCTION_URL = 'https://elora-skincare-phi.vercel.app'
export const SOCIAL_SHARE_IMAGE = `${PRODUCTION_URL}/og-image.webp`

export const SEO_DEFAULTS = {
  siteName: SITE.name,
  siteUrl: PRODUCTION_URL,
  defaultImage: SOCIAL_SHARE_IMAGE,
  defaultTitle: `${SITE.name} — ${SITE.tagline}`,
  defaultDescription:
    'ÉLORA is a luxury lavender-inspired skincare storefront showcase. Explore calm botanical cleansers, serums, moisturisers and evening rituals.',
}

export const NON_INDEXABLE_PREFIXES = [
  ROUTES.cart,
  ROUTES.wishlist,
  ROUTES.checkout,
  ROUTES.orderConfirmation,
  ROUTES.account,
  ROUTES.login,
  ROUTES.register,
  ROUTES.styleGuide,
]

export function buildCanonicalUrl(pathname = '/') {
  const cleanPath = String(pathname || '/').split('?')[0].split('#')[0]
  if (!cleanPath || cleanPath === '/') {
    return `${PRODUCTION_URL}/`
  }
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`
  const trimmed = normalized.replace(/\/+$/, '')
  return `${PRODUCTION_URL}${trimmed || '/'}`
}

export function isIndexablePath(pathname = '/') {
  const cleanPath = String(pathname || '/').split('?')[0].split('#')[0]
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`
  return !NON_INDEXABLE_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
  )
}

export const PAGE_SEO = {
  home: {
    title: null,
    description:
      'Discover ÉLORA — Lavender Serenity luxury skincare crafted for moments of calm, care and everyday radiance.',
  },
  shop: {
    title: 'Shop Skincare',
    description:
      'Browse ÉLORA cleansers, botanical serums, barrier moisturisers and night care formulations priced in INR.',
  },
  cart: {
    title: 'Your Shopping Bag',
    description: 'Review your selected ÉLORA skincare formulations, demo promo codes and shipping progress.',
  },
  wishlist: {
    title: 'Your Wishlist',
    description: 'Revisit your saved ÉLORA skincare favourites and add formulations directly to your bag.',
  },
  checkout: {
    title: 'Checkout',
    description: 'Simulated ÉLORA checkout preview with Indian shipping validation and demo payment options.',
  },
  login: {
    title: 'Log in',
    description: 'Access the ÉLORA frontend demo member experience or continue to guest checkout.',
  },
  register: {
    title: 'Create account',
    description: 'Preview account registration in the ÉLORA luxury skincare storefront demonstration.',
  },
  account: {
    title: 'Your Account',
    description: 'Manage your in-memory ÉLORA demo profile and inspect locally stored demo order receipts.',
  },
  faq: {
    title: 'Frequently Asked Questions',
    description:
      'Answers on ÉLORA botanical skincare rituals, INR shipping thresholds, demo promo codes, simulated checkout, wishlist and order tracking.',
  },
}
