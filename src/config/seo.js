import { SITE } from './site'

export const SEO_DEFAULTS = {
  siteName: SITE.name,
  defaultTitle: `${SITE.name} — ${SITE.tagline}`,
  defaultDescription:
    'ÉLORA is a luxury lavender-inspired skincare storefront showcase. Explore calm botanical cleansers, serums, moisturisers and evening rituals.',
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
