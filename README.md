# Beauty in the Jungle

Luxury tropical boutique storefront starter for Kenya and international customers.

## Visible storefront pages
- `/beauty`
- `/home-decor`
- `/fashion`

The root `/` redirects to `/beauty`, so the site has exactly three category destinations in its primary navigation.

## Requirements
- Node.js 20.9+ (Node 22 LTS recommended)
- npm

## Run locally
```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Current implementation
- Responsive luxury tropical visual identity
- Three category storefronts
- Product catalogue seed data in `src/data/products.ts`
- Sorting by featured / price
- Add-to-bag, quantity adjustment and remove actions
- Saved-product heart interaction
- Mobile navigation and search-bar interaction
- KES product-price presentation
- Checkout API safety placeholder (returns 501 until payment and order persistence are configured)

## Important launch requirements
This is a storefront foundation, not a live payment-ready shop. Before taking real orders:
1. Choose and configure a merchant payment provider. For Kenya, evaluate M-Pesa via a licensed payment gateway (for example, a Daraja-integrated provider) and card payments for international customers.
2. Implement server-side payment initiation, signed webhook verification, idempotency and order status transitions.
3. Add PostgreSQL persistence and migrations for products, customers, carts, orders, payments and shipping addresses.
4. Add an authenticated admin interface for products, inventory, fulfilment and refunds.
5. Configure shipping zones, rates, taxes, privacy/returns policies and transactional email.
6. Replace demo product content and confirm product photography licensing.
7. Add automated tests, security review, accessibility review and production deployment configuration.

Never place payment secrets in browser code or commit `.env.local`.

## Project structure
```text
src/
  app/
    api/checkout/route.ts
    beauty/page.tsx
    home-decor/page.tsx
    fashion/page.tsx
  components/
    category-page.tsx
    storefront.tsx
  data/products.ts
```
