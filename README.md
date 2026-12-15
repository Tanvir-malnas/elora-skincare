# ÉLORA — Luxury Skincare E-Commerce Storefront

**Tagline:** *Calm Skin. Confident You.*  
**Theme:** *Lavender Serenity*

ÉLORA is a frontend luxury skincare storefront built with React 19, Vite, Tailwind CSS v4, React Router v7, and Framer Motion. It demonstrates a complete luxury beauty shopping flow — from an editorial homepage and URL-synchronized product catalogue to a simulated multi-step checkout, demo authentication, and local order history.

> **Demo Storefront Notice:** ÉLORA is a frontend demonstration project. Products, accounts, promo codes, shipping policies, checkout, and order tracking use mock data and browser-local storage only. No real payments, shipping, or backend authentication take place.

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
│   └── robots.txt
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

ÉLORA is pre-configured for static SPA hosting on **Vercel**:

1. **Repository Setup:** Initialize Git inside `elora/` (or push `elora-phase1/` and set Vercel **Root Directory** to `elora`).
2. **Vercel Build Settings:**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. **SPA Routing (`vercel.json`):** Configured with a `rewrites` rule so direct requests and browser refreshes on nested routes (e.g. `/shop`, `/product/...`, `/checkout`, `/account/orders/...`, `/faq`) serve `/index.html` cleanly instead of `404`.
4. **Environment Variables:** None required to run the demo storefront (`isMockMode` stays active when `VITE_API_BASE_URL` is unset).
5. **Post-Deploy Checklist:** Once the final production domain is assigned, add `<link rel="canonical">` tags and `Sitemap:` in `public/robots.txt` + `public/sitemap.xml`.

---

## Future Backend Integration Plan

1. Set `VITE_API_BASE_URL` in `.env` so `isMockMode` in `src/services/httpClient.js` switches off mock mode.
2. Replace synchronous mock accessors in `productService.js`, `authService.js`, and `orderService.js` with `httpClient` REST requests (`/products`, `/auth/*`, `/orders/*`) using HttpOnly session cookies.
3. Add server-side stock validation, real payment gateway webhooks, and dynamic server-rendered meta tags / `sitemap.xml` once the production domain is assigned.

---

## Current Limitations

- **Client-Side SPA SEO:** Route titles and meta tags update on mount via `usePageTitle`; social crawlers that do not execute JavaScript read the base metadata in `index.html`. `canonical` links and `sitemap.xml` should be configured once a production domain is finalized.
- **Frontend-Only Auth & Orders:** Demo login and order receipts are illustrative only; local orders are tied to the current browser (`localStorage`), not a backend user database.
- **Automated Testing Scope:** Unit/domain logic is verified with Node's built-in test runner (`npm test`). End-to-end UI rendering should be verified manually in a browser when Chrome remote debugging is unavailable.
