import { DEMO_COUPONS, SHIPPING_POLICY } from '@/config/site'
import { formatPrice } from '@/utils/formatPrice'

const FREE_THRESHOLD = formatPrice(SHIPPING_POLICY.freeThreshold)
const STANDARD_RATE = formatPrice(SHIPPING_POLICY.standardRate)
const COUPON_ELORA = DEMO_COUPONS.ELORA10
const COUPON_WELCOME = DEMO_COUPONS.WELCOME15

export const FAQ_CATEGORIES = [
  { id: 'products', label: 'Products & Skincare' },
  { id: 'orders', label: 'Orders & Payments' },
  { id: 'shipping', label: 'Shipping & Delivery' },
  { id: 'returns', label: 'Returns & Refunds' },
  { id: 'account', label: 'Account & Wishlist' },
  { id: 'tracking', label: 'Order Tracking' },
]

export const FAQS = [
  // Products & Skincare (4)
  {
    id: 'faq-products-fictional',
    category: 'products',
    featuredOnHome: true,
    question: 'Are ÉLORA skincare formulations available for real purchase?',
    answer:
      'No. ÉLORA is a fictional luxury skincare concept storefront built as an interactive React demonstration. All eight formulations, ingredient lists, INR prices and stock levels are illustrative mock data.',
  },
  {
    id: 'faq-products-routine',
    category: 'products',
    featuredOnHome: false,
    question: 'How is the three-step ÉLORA ritual structured?',
    answer:
      'Our showcase highlights a calm three-step sequence: Step 01 Cleanse with Velvet Oat Cleanser, Step 02 Treat with Wisteria Peptide Serum, and Step 03 Seal with Cloud Barrier Cream or an evening oil.',
  },
  {
    id: 'faq-products-claims',
    category: 'products',
    featuredOnHome: false,
    question: 'Does ÉLORA make dermatologist-tested or clinical skincare claims?',
    answer:
      'No. Because ÉLORA is a demonstration brand, we intentionally avoid presenting unverified clinical results, dermatologist certifications or medical efficacy guarantees as real facts.',
  },
  {
    id: 'faq-products-stock',
    category: 'products',
    featuredOnHome: false,
    question: 'How do product stock indicators and bag quantity limits work?',
    answer:
      'Each mock formulation includes a sample stock count and a per-order maximum of 10 units (or available mock stock if lower). Add-to-bag controls across the homepage, shop, product page, wishlist and reorder flow enforce these caps automatically.',
  },

  // Orders & Payments (4)
  {
    id: 'faq-orders-coupons',
    category: 'orders',
    featuredOnHome: true,
    question: 'Which demo promo codes work in the shopping bag?',
    answer: `You can test ${COUPON_ELORA.code} (${COUPON_ELORA.percent}% off merchandise subtotal) or ${COUPON_WELCOME.code} (${COUPON_WELCOME.percent}% off merchandise subtotal). Only one promo code can be active per order — codes do not stack.`,
  },
  {
    id: 'faq-orders-payments',
    category: 'orders',
    featuredOnHome: false,
    question: 'Are real payments processed during checkout?',
    answer:
      'No. Checkout offers only Demo Cash on Delivery and Simulated UPI Payment. ÉLORA never requests real card numbers, UPI PINs or banking credentials, and no real charges take place.',
  },
  {
    id: 'faq-orders-guest',
    category: 'orders',
    featuredOnHome: false,
    question: 'Can I complete demo checkout as a guest without signing in?',
    answer:
      'Yes. You can proceed straight through the three-step demo checkout as a guest, or optionally sign in with the Demo Member Account to pre-fill your display name and email in memory.',
  },
  {
    id: 'faq-orders-reorder',
    category: 'orders',
    featuredOnHome: false,
    question: 'How does the Reorder button calculate prices and availability?',
    answer:
      'Reordering reads live product prices and current mock stock without modifying your historical order receipt. Any unavailable items or quantities constrained by bag limits are clearly reported.',
  },

  // Shipping & Delivery (3)
  {
    id: 'faq-shipping-threshold',
    category: 'shipping',
    featuredOnHome: true,
    question: 'What is the illustrative free shipping threshold?',
    answer: `Under our demo shipping policy, orders with a post-discount merchandise subtotal of ${FREE_THRESHOLD} or more qualify for complimentary standard delivery. Orders below ${FREE_THRESHOLD} include a ${STANDARD_RATE} standard demo shipping estimate.`,
  },
  {
    id: 'faq-shipping-timeline',
    category: 'shipping',
    featuredOnHome: false,
    question: 'What delivery timeframe is shown in the demo?',
    answer:
      'Standard Delivery (Demo) displays an illustrative 3–5 business days window for preview purposes. Because ÉLORA is a frontend showcase, no physical parcels are dispatched.',
  },
  {
    id: 'faq-shipping-address-privacy',
    category: 'shipping',
    featuredOnHome: false,
    question: 'Is my shipping address or phone number stored after checkout?',
    answer:
      'No. Contact details and Indian shipping addresses entered during Step 1 of checkout remain strictly in React memory for that session and are never written to localStorage or sent to a server.',
  },

  // Returns & Refunds (3)
  {
    id: 'faq-returns-policy',
    category: 'returns',
    featuredOnHome: true,
    question: 'Does ÉLORA offer real returns or refunds?',
    answer:
      'Because ÉLORA is a demonstration storefront with no real purchases, payments or shipments, no real return pickups or financial refunds are processed.',
  },
  {
    id: 'faq-returns-cancel',
    category: 'returns',
    featuredOnHome: false,
    question: 'How can I clear or reset a simulated demo order?',
    answer:
      'Demo order receipts are stored only in your own browser localStorage under elora.demoOrders.v1. You can clear browser site storage at any time to reset local demo receipts, cart or wishlist.',
  },
  {
    id: 'faq-returns-receipt',
    category: 'returns',
    featuredOnHome: false,
    question: 'Can I print a copy of my simulated order receipt?',
    answer:
      'Yes. Open any demo order from your Account Order History and select Print Demo Receipt to launch your browser print or Save-as-PDF dialog.',
  },

  // Account & Wishlist (4)
  {
    id: 'faq-account-demo-auth',
    category: 'account',
    featuredOnHome: true,
    question: 'How does demo login and account registration work?',
    answer:
      'Sign-in and registration simulate a member session strictly in memory using React state. No passwords, fake JWTs or authentication credentials are stored in localStorage or verified by a backend.',
  },
  {
    id: 'faq-account-wishlist-persistence',
    category: 'account',
    featuredOnHome: false,
    question: 'Will my wishlist and shopping bag stay saved if I refresh?',
    answer:
      'Yes. Saved wishlist product IDs, shopping bag quantities, applied demo coupon codes and recently viewed items persist locally in your browser via safe localStorage utilities.',
  },
  {
    id: 'faq-account-signout',
    category: 'account',
    featuredOnHome: false,
    question: 'What happens when I click Sign Out in the Account dashboard?',
    answer:
      'Signing out clears your in-memory demo profile session and returns you to guest browsing while keeping your shopping bag and saved wishlist intact.',
  },
  {
    id: 'faq-account-profile-edits',
    category: 'account',
    featuredOnHome: false,
    question: 'Are edits made in Profile Details saved permanently?',
    answer:
      'Profile edits update your active in-memory demo session immediately across the header and dashboard, and reset when you reload the tab or sign out so no personal details are persisted.',
  },

  // Order Tracking (3)
  {
    id: 'faq-tracking-stages',
    category: 'tracking',
    featuredOnHome: true,
    question: 'How does simulated order tracking work?',
    answer:
      'Every newly placed demo order starts at Order Confirmed and displays a five-stage illustrative timeline: Order Confirmed, Processing, Packed, Shipped and Delivered.',
  },
  {
    id: 'faq-tracking-courier',
    category: 'tracking',
    featuredOnHome: false,
    question: 'Why is there no real courier tracking number on my order?',
    answer:
      'ÉLORA intentionally does not fabricate courier tracking numbers or pretend real fulfillment occurs. Tracking milestones are visual previews of how order status would appear in a production store.',
  },
  {
    id: 'faq-tracking-browser-local',
    category: 'tracking',
    featuredOnHome: false,
    question: 'Can I view my demo orders on another device or browser?',
    answer:
      'No. Because demo order snapshots are stored locally in this browser rather than in a remote database, order history appears only in the browser where the demo checkout was completed.',
  },
]

export const HOME_FAQS = FAQS.filter((item) => item.featuredOnHome).slice(0, 6)

export function getFaqCategoryLabel(categoryId) {
  return FAQ_CATEGORIES.find((cat) => cat.id === categoryId)?.label ?? categoryId
}

export function filterFaqs(faqs, { query = '', category = 'all' } = {}) {
  const term = query.trim().toLowerCase()

  return faqs.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false
    }
    if (term) {
      const inQuestion = item.question.toLowerCase().includes(term)
      const inAnswer = item.answer.toLowerCase().includes(term)
      if (!inQuestion && !inAnswer) return false
    }
    return true
  })
}
