# VASTRIKA

A premium Indian saree storefront built with standalone Angular components, TypeScript, signals, and a CSS design system. The first development phase establishes the application foundation; product and checkout features will be added in small, reviewable phases.

## Architecture

```text
src/app/
├── core/                 # API abstractions, guards, interceptors, app-wide services
│   ├── models/           # Product, Category, Customer, Order, and related contracts
│   └── services/         # Storage, catalog, cart, auth, and order services
├── shared/               # Reusable UI, pipes, directives, and presentational helpers
├── layout/
│   ├── storefront/       # Customer facing shell and navigation
│   └── admin-layout/     # Separate administration shell
├── features/
│   ├── home/             # Editorial landing page
│   ├── products/         # Catalogue, filters, product details
│   ├── categories/
│   ├── cart/
│   ├── wishlist/
│   ├── auth/
│   ├── account/
│   ├── checkout/         # COD simulation only until the final payment phase
│   ├── orders/
│   └── admin/            # Dashboard and mock-data management
├── app.config.ts
└── app.routes.ts         # Lazy feature routes
```

Feature routes will load standalone components lazily. UI state belongs in signals and feature services; forms use Reactive Forms. Services will initially read mock JSON and localStorage behind interfaces so an HTTP-backed implementation can replace them without coupling components to storage details. No payment provider is configured in this project.

## Design system (Phase 1)

Global tokens and accessible primitives live in `src/styles.css`: warm ivory surfaces, burgundy actions, antique gold accents, charcoal text, Playfair Display headings, and DM Sans body text. Components should use these tokens rather than adding one-off colors or typography. The `.container`, `.eyebrow`, and `.button` classes provide a small shared foundation; feature-specific styles stay with their components.

## Implementation roadmap

1. **Project setup and design system** — Angular workspace, route-ready standalone root, typography, color tokens, and global primitives.
2. **Homepage and storefront layout** — responsive header, navigation, editorial hero, collections, and footer.
3. **Product catalogue and product details** — typed mock products, listing cards, gallery, and product information.
4. **Search, filtering, and sorting** — query suggestions and usable catalogue controls.
5. **Cart and wishlist** — signal-backed services persisted in localStorage.
6. **Customer authentication and profile** — mock auth, validated forms, profile, and addresses.
7. **Checkout and order management** — address and totals flow, simulated COD, and order tracking UI.
8. **Admin dashboard and CRUD operations** — mock analytics and management screens backed by localStorage.
9. **Responsive refinement and optimization** — accessibility, loading/empty/error states, and build/performance cleanup.
10. **Backend API readiness** — API interfaces, environment configuration, and replacement of mock data services.
11. **Payment gateway integration** — only after the other modules are complete and reviewed.

## Run locally

```bash
npm install
npm start
```

## Phase 3.1 catalogue

The mock catalogue contains 24 products across nine categories. Prices, descriptions, ratings and stock quantities are sample data. Product and category data are accessed through `ProductService`; the product detail page provides product information, a gallery, stock-limited quantity selection, and a simulated delivery check.

Open `/products` for the complete catalogue, `/category/banarasi` for an example category, and a product card for its details. The category links and Load more button work. The remaining filters, sorting, search and wishlist are reserved for later phases. Invalid category and product URLs display a not-found message.

Some products need suitable product photographs; see [the placeholder inventory](public/images/products/placeholders/README.md). Existing photographs are illustrative and their sources are listed in [the homepage credits](public/images/home/credits.md).

For a manual check, use the homepage category and product links, try valid and invalid category and product URLs, and test the catalogue at desktop and mobile widths. On mobile, open and close Filters and choose a category. On `/products`, use Load more to reveal the remaining products.

Angular 21 is used because it is supported by the available Node 22.22.0 runtime. Angular 22 requires Node 22.22.3 or newer. Upgrade the runtime before moving this workspace to Angular 22.

## Phase 3.2 product details

Product images are limited to those already associated with each mock product. Every current product has one image; additional genuine views have not yet been supplied. The PIN check is a simulation, taxes and policies are provisional, and shopping and wishlist actions are disabled until a later phase.

Run `npm test` to check the shared discount utility and audit all 24 mock prices. For manual testing, open a product from the homepage or `/products`, check the image preview and zoom, adjust quantity to its limits, and try both an invalid PIN and `560001`. Try `/product/mogra-organza` for an out-of-stock product and `/product/not-real` for the not-found state. Inspect desktop and mobile layouts and the expandable product details.

## Phase 3.3 product enhancements

Product details include related products, recently viewed items, and fictional demonstration reviews. Recently viewed IDs are stored locally in the browser (up to eight); clearing site storage clears this history. Quick view is available on catalogue cards. Review averages and counts are derived from the mock reviews. Shopping actions remain disabled.

For manual checks, visit two product pages and refresh to verify Recently Viewed, inspect related products, and use Quick view on `/products`. Check Escape, Tab and backdrop closing, then use the review sort menu on Marigold Noor Silk. Scroll a product page at desktop and mobile widths to inspect the gallery and product information. All products currently have one image; see the placeholder inventory for missing photographs.
