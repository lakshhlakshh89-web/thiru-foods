# Thiru Foods — Goodness in Every Grain

A premium, responsive direct-to-consumer storefront for Thiru Foods. The site is a client-side React application with a complete product catalogue, verified product photography, rich galleries, cart and wishlist persistence, search, filters, and accessible, reduced-motion-aware interactions.

The official site at [thirufoods.in](https://thirufoods.in/) was used **only as a content reference**. The interface, design system, layout, typography, and motion were created independently for this project.

---

## Quick start

### Requirements

- Node.js **20.19+** or **22.12+** (Vite 8 requirement)
- npm 10+
- A modern browser with JavaScript enabled

No API keys or `.env` file are required to run the front end.

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload. |
| `npm run build` | Type-check with TypeScript and create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally for a final check. |
| `npm run lint` | Run Oxlint across the source tree. |

### Optional local verification

With the dev server running, the Playwright scripts in `tools/` can be run from the project root:

```bash
node tools/smoke-test.mjs
node tools/layout-check.mjs
node tools/image-check.mjs
```

They use Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe` by default. Override it if Chrome lives elsewhere:

```bash
CHROME_PATH=/path/to/chrome node tools/smoke-test.mjs
BASE_URL=http://127.0.0.1:4173 node tools/smoke-test.mjs
```

These checks do not add images to the project.

---

## What is included

### Pages and routes

| Route | Description |
| --- | --- |
| `/` | Home — hero, brand story, category collections, featured products, new arrivals, combos, preparation, FAQ. |
| `/shop` | Full catalogue with search, category and price filters, and sorting. |
| `/categories` | All six verified product categories. |
| `/categories/:slug` | Filtered category listing. |
| `/product/:slug` | Product detail with gallery, zoom, tabs, quantity, wishlist and related products. |
| `/combos` | Combo products. |
| `/cart` | Cart with quantities, subtotal and order summary. |
| `/checkout` | Checkout form with client-side validation. |
| `/about` | Brand story and contact information. |
| `/contact` | Contact details and demo enquiry form. |
| `/track-order` | Demo order tracking interface. |
| `/wishlist` | Saved products. |
| `*` | Friendly 404 page. |

### Product data

`src/data/products.ts` contains the full 23-product catalogue and six categories verified from the official storefront:

- Combo Products — 6
- Diabetic Friendly Mixes — 6
- Dosa Mixes — 8
- Immunity Boosters — 5
- Kids’ Favourite — 7
- Nutri Mixes — 3

Prices, weights, collection groupings and category counts come from the official site. Ingredient and nutrition statements on the site point to the printed pack, so product galleries show the original packaging panels rather than inventing values.

### Imagery

The project uses **only images supplied in your `images.zip`**. All product imagery in `src/assets/products/` and the brand assets in `src/assets/brand/` was derived from that archive and optimized to WebP with Sharp. Galleries include the original front, back, ingredients, nutrition, cooking instructions and product-value panels where they were supplied. The extracted source directory is ignored by Git; only the optimized assets used by the app are committed.

No external logo, favicon, stock photo, generated image or `placeholder.svg` is used. The Thiru Foods wordmark is rendered as styled text, not an image. No fabricated reviews, certifications, awards or company statistics were added.

Brand colours:

| Token | Hex |
| --- | --- |
| Forest | `#163D2B` |
| Deep | `#112F22` |
| Cream | `#F9F6ED` |
| Saffron | `#E9AE47` |
| Olive | `#758A4B` |
| Text | `#23392D` |

Typography: **Cormorant Garamond** for display headings and **DM Sans** for body copy.

---

## Architecture

```text
src/
├── assets/
│   ├── brand/          Category images supplied in images.zip
│   └── products/       Optimized packaging galleries
├── components/         Header, footer, cards, search, cart drawer, overlays
├── data/products.ts    Verified catalogue, categories and collections
├── lib/                GSAP helpers and SEO hooks
├── pages/              Route-level screens
├── store/useStore.ts   Zustand cart and wishlist state
├── App.tsx             Routes, layout and global overlays
├── index.css           Tailwind theme and shared design tokens
└── main.tsx            Application entry point
```

### Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- React Router 7
- Zustand with `localStorage` persistence
- GSAP + ScrollTrigger
- Framer Motion
- Lenis smooth scrolling
- Lucide React icons
- Sharp and Playwright Core for local asset/verification tooling

### Interaction and accessibility

- All interactive controls are keyboard accessible with visible focus styles.
- `prefers-reduced-motion` disables nonessential GSAP, Framer Motion and Lenis animation.
- Images are lazy loaded below the fold and use descriptive alternative text when meaningful.
- Product cards, search and navigation expose appropriate ARIA labels.
- Responsive layouts were checked at 1440px, 820px and 390px with no horizontal overflow.

### SEO

- Per-route title and meta description updates via `useSeo`.
- Open Graph metadata in `index.html`.
- Product and collection JSON-LD structured data.
- Semantic headings and landmarks.
- Add a canonical URL, `og:image`, sitemap and robots file once the production domain is confirmed.

---

## Backend integration boundary

This repository is a **front-end storefront only**. It intentionally does not simulate a successful payment or a confirmed order.

Currently client-side only:

- Cart and wishlist persist in `localStorage`.
- Checkout validates input and displays an order summary.
- Contact form, order tracking and checkout clearly state that live services are not connected.
- Product stock availability is not fetched from an inventory service.

Before taking real orders, connect:

1. **Catalogue API** — products, categories, pricing, stock and images.
2. **Cart/checkout API** — server-side price recalculation, taxes, shipping and order creation.
3. **Payment gateway** — server-side checkout/session creation and webhook verification. Never trust a client-side success redirect as proof of payment.
4. **Order tracking** — authenticated lookup by order number and email/phone.
5. **Contact form** — spam protection and email/CRM delivery.
6. **Authentication** — customer accounts, saved addresses and wishlists if required.
7. **Inventory and fulfilment** — stock reservation, order status and shipping updates.

No credentials or payment secrets belong in this front-end repository. Store them in the hosting provider’s environment/secret manager and keep privileged operations server-side.

---

## Deployment

This is a static single-page application. Build output is written to `dist/`.

### Vercel

1. Import the repository.
2. Framework: **Vite**.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy. React Router paths are handled by Vercel’s Vite SPA fallback.

### Netlify

1. Build command: `npm run build`.
2. Publish directory: `dist`.
3. Add a SPA redirect so deep links resolve to `index.html`:

```text
/*  /index.html  200
```

Place this in `public/_redirects` or configure it in Netlify’s redirect settings.

### Cloudflare Pages

1. Build command: `npm run build`.
2. Output directory: `dist`.
3. Add a SPA fallback rewrite from `/*` to `/index.html`.

### Static web server / Nginx

Serve `dist/` and rewrite unknown paths to `index.html`:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Enable HTTPS, set long-lived cache headers for hashed `/assets/*` files, and keep `index.html` uncached or revalidated.

---

## Business contact details shown in the site

- Email: `admin@thirufoods.in`
- Email: `thirufoodsofficial@gmail.com`
- Phone: `+91 98420 45026`
- Address: `No 194, Labour Colony 1st Street, Guindy, Chennai 600032`

These details were taken from the official website.

---

## Notes

- All work is currently uncommitted; no deployment or publish action has been performed.
- The official website was used for factual content only. No UI, CSS, layout or animation was copied from it.
- Product/enquiry submission endpoints and payment integration require real business requirements and credentials before going live.
