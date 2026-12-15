# ÉLORA — Luxury Skincare E-Commerce Storefront

**Live Demo:** https://elora-skincare-phi.vercel.app/  
**GitHub Repository:** https://github.com/Tanvir-malnas/elora-skincare  
**Tagline:** *Calm Skin. Confident You.*  
**Theme:** *Lavender Serenity*

ÉLORA is a frontend luxury skincare storefront built with React 19, Vite, Tailwind CSS v4, React Router v7, and Framer Motion. It demonstrates a complete luxury beauty shopping flow — from an editorial homepage and URL-synchronized product catalogue to a simulated multi-step checkout, demo authentication, and local order history.

> **Simulation & Demo Notice:** ÉLORA is a frontend-only demonstration project. **Authentication, payments, and orders are simulated** using mock data, in-memory React state, and browser `localStorage` receipts only. No real user accounts are authenticated, no payment credentials or real transactions are processed, and no physical shipments occur.

---

## Features

- **Editorial Homepage (`/`)**:
  - Dismissible, rotating announcement bar and sticky responsive navigation with live cart/wishlist badges and product search bar.
  - 3-slide crossfading **Hero Carousel** (`4s` autoplay, manual arrows/progress indicators, Play/Pause control, mobile touch swipe, `prefers-reduced-motion` support).
  - Brand philosophy strip, category showcase, INR-priced bestsellers, full-width *Evening Edit* campaign banner, guided skin concerns index, interactive 3-step *Skincare Ritual*, clearly labeled demo community notes, 6-question FAQ accordion preview, and validated newsletter form.
- **FAQ Centre (`/faq`)**:
  - Searchable across questions and answers, category-filtered across 6 topics (*Products & Skincare*, *Orders & Payments*, *Shipping & Delivery*, *Returns & Refunds*, *Account & Wishlist*, *Order Tracking*), with accessible accordion interactions and empty-search fallback.
- **Shop Catalogue (`/shop`)**:
  - URL-synchronized filters (`?q=`, `?category=`, `?concern=`, `?minPrice=`, `?maxPrice=`, `?inStock=`, `?sort=`) supporting shareable links and browser Back/Forward navigation.
  - Desktop sticky filter sidebar, accessible mobile filter drawer, active filter chips, 6 sorting modes, and empty-results state.
- **Product Details (`/product/:productId`)**:
  - Large `4:5` image gallery with accessible Lightbox inspection, stock indicator, stock-capped quantity selector, Add to Bag confirmation, Wishlist toggle, collapsible Ingredients/How-to-Use/Demo Shipping accordions, Related Products, and `localStorage`-persisted Recently Viewed history.
- **Shopping Bag & Wishlist (`/cart`, `/wishlist`, Cart Drawer)**:
  - Slide-over accessible Shopping Bag drawer with focus trap and `Escape` dismissal.
  - Two-column Shopping Bag page with `₹2,999` free shipping progress indicator (`₹149` standard demo shipping below threshold), *Move to wishlist*, and single-coupon promo support.
- **Simulated Checkout & Confirmation (`/checkout`, `/order-confirmation/:orderId`)**:
  - Three-step flow (*Contact & Shipping* → *Delivery & Payment* → *Review & Place Order*) with Indian mobile and 6-digit PIN validation, guest checkout support, duplicate-submission prevention, and immutable non-sensitive demo order snapshots.
- **Demo Account Dashboard (`/login`, `/register`, `/account`, `/account/orders`, `/account/orders/:orderId`)**:
  - In-memory demo session (no passwords, tokens, or shipping addresses persisted in `localStorage`), profile editing, live stats, newest-first Order History with search/filter, 5-stage simulated tracking timeline, stock-safe *Reorder*, and printable receipt (`window.print()`).

---

## Tech Stack

- **UI & Routing:** React 19, React Router v7 (`createBrowserRouter`, `React.lazy` + `Suspense`)
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/vite`), `@fontsource/cormorant-garamond`, `@fontsource-variable/dm-sans`
- **Motion & Icons:** Framer Motion (`MotionConfig reducedMotion="user"`), Lucide React
- **HTTP Client:** Axios (prepared in `src/services/httpClient.js` for future REST API parity)
- **Tooling & Quality:** Vite 8, `oxlint`, Node built-in test runner (`node:test`)

---

## Folder Structure

```text
elora/
├── public/
│   ├── favicon.svg
│   ├── og-image.webp              # Social sharing Open Graph / Twitter preview image
│   ├── robots.txt                 # Crawler directives & production Sitemap URL
│   └── sitemap.xml                # Static sitemap for public, indexable pages
├── src/
│   ├── app/                       # router.jsx, lazyPages.jsx (lazy routes + error boundary)
│   ├── assets/images/             # 16 local optimized WebP product & editorial images
│   ├── components/
│   │   ├── account/               # Dashboard sidebar, stats, orders, timeline, profile form
│   │   ├── cart/                  # CartDrawer, CartItemRow, CartSummary, FreeShippingProgress
│   │   ├── checkout/              # CheckoutStepper, CheckoutSummary
│   │   ├── common/                # FAQAccordion, PageLoader, RouteErrorBoundary
│   │   ├── home/                  # HeroBanner carousel & 9 editorial homepage sections
│   │   ├── layout/                # AnnouncementBar, Navbar, MobileMenu, SearchBar, Footer
│   │   ├── product/               # ProductCard, Grid, Gallery, Accordion, Related, Recent
│   │   ├── shop/                  # ShopHeader, FilterSidebar, MobileFilterDrawer, SortDropdown
│   │   └── ui/                    # Button, Container, FormField, PasswordInput, Reveal, SectionHeading
│   ├── config/                    # routes.js, seo.js, site.js (shipping, coupons, storage keys)
│   ├── context/                   # AuthProvider, CartProvider (+ cartReducer), WishlistProvider
│   ├── data/                      # faqs.js, home.js, products.js (8 mock formulations, 21 FAQs)
│   ├── hooks/                     # useAuth, useCart, useWishlist, useProductFilters, useRecentlyViewed, usePageTitle
│   ├── pages/                     # Route screens
│   ├── services/                  # authService, httpClient, orderService, productService
│   └── utils/                     # cartPricing, checkoutValidation, formatPrice, storage
├── tests/                         # Repeatable Node unit/logic tests
├── .env.example                   # Optional API base URL template (empty = mock mode)
├── .gitignore
├── index.html
├── package.json
├── vercel.json                    # Vercel Vite build & React Router SPA rewrite rules
└── vite.config.js
```

---

## Getting Started

```bash
cd elora
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server (`http://localhost:5173`) |
| `npm run lint` | Run `oxlint` static analysis |
| `npm test` | Run repeatable Node logic tests (`tests/*.test.js`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Demo Credentials & Promo Codes

- **Demo Account:** On `/login` or `/account`, click **Use Demo Account** (*Ananya Rao*, `ananya.demo@elora.in`), or enter any valid email and 6+ character demo password.
- **Demo Coupon Codes (one per order, non-stackable):**
  - `ELORA10` — 10% off merchandise subtotal
  - `WELCOME15` — 15% off merchandise subtotal
- **Demo Shipping Policy:** Complimentary standard delivery on post-discount subtotals of `₹2,999` or more; `₹149` below threshold.

---

## Architecture & State Management

- **Single Source of Truth for Cart & Pricing:** `CartProvider` persists only sanitized `{ productId, quantity }` entries (`elora.cart.v1`) and demo coupon codes (`elora.coupon.v1`). Line subtotals, discounts, shipping thresholds, and totals are derived dynamically via `productService` and `cartPricing.js` so stale prices are never stored.
- **In-Memory Demo Auth (`AuthProvider`):** Session identity and profile edits live strictly in React memory. No passwords, tokens, or personal shipping addresses are ever saved to `localStorage`.
- **Browser-Local Demo Orders (`orderService.js`):** Completed demo orders freeze only non-sensitive product snapshots and totals into `elora.demoOrders.v1` so historical prices remain accurate even if live catalogue prices change.

---

## Engineering & Performance Highlights

- **Route-Based Code Splitting:** `React.lazy` + `Suspense` route boundaries (`src/app/lazyPages.jsx`) paired with `vite.config.js` vendor chunking (`react-vendor`, `motion-vendor`, `icons-vendor`) keep the initial app entry chunk lean (`96.26 kB` raw / `28.27 kB` gzip) with zero Vite chunk warnings.
- **Asset & Font Ownership:** All 16 `.webp` images and Cormorant Garamond / DM Sans fonts are bundled locally (`src/assets/images/` and `@fontsource`) with zero reliance on fragile third-party image CDNs.
- **Accessibility & Motion Safety:** Skip-to-content navigation, keyboard focus traps inside modals/drawers/lightboxes, live region announcements, and `MotionConfig reducedMotion="user"` compliance.

---

## Deployment (GitHub & Vercel)

- **Repository:** https://github.com/Tanvir-malnas/elora-skincare
- **Production URL:** https://elora-skincare-phi.vercel.app/

ÉLORA is configured for static SPA hosting on **Vercel**:

1. **Vercel Build Settings:**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
2. **SPA Routing (`vercel.json`):** Configured with a `rewrites` rule (`/((?!assets/).*)` -> `/index.html`) so direct requests and browser refreshes on nested routes (e.g. `/shop`, `/product/...`, `/checkout`, `/account/orders/...`, `/faq`) serve `/index.html` cleanly instead of returning `404`.
3. **Production SEO & Social Metadata:** Canonical URLs, `og:url`/`og:image`/`twitter:*` metadata (`index.html`, `src/config/seo.js`, `src/hooks/usePageTitle.js`), `public/robots.txt`, and `public/sitemap.xml` are configured for `https://elora-skincare-phi.vercel.app/`.
4. **Environment Variables:** None required to run the demo storefront (`isMockMode` stays active when `VITE_API_BASE_URL` is unset).

---

## Future Backend Integration Plan

1. Set `VITE_API_BASE_URL` in `.env` so `isMockMode` in `src/services/httpClient.js` switches off mock mode.
2. Replace synchronous mock accessors in `productService.js`, `authService.js`, and `orderService.js` with `httpClient` REST requests (`/products`, `/auth/*`, `/orders/*`) using HttpOnly session cookies.
3. Add server-side stock validation, real payment gateway webhooks, and dynamic server-rendered product metadata once a catalog database is connected.

---

## Current Limitations

- **Simulated Authentication, Payments & Orders:** Demo login, registration, Cash-on-Delivery / UPI checkout selections, order creation, and 5-stage order tracking are frontend-only simulations. Profile sessions reside in memory only (no passwords or tokens persisted), and demo order receipts live only in the current browser's `localStorage`.
- **Client-Side SPA SEO:** Base Open Graph, Twitter, and canonical metadata live in `index.html`, while per-route canonicals, descriptions, and `noindex` tags update on mount via `usePageTitle`. Social scrapers that do not execute JavaScript read the root metadata in `index.html`.
- **Automated Testing Scope:** Domain, validation, pricing, FAQ, SEO, and routing rules are verified with Node's built-in test runner (`npm test`). Live headless Chrome verification should be run manually or in CI where Chrome remote debugging is available.
