# ShipYard — Product Catalog

A responsive product-catalog storefront built with the Next.js App Router and TypeScript.

## Live site

https://manoharyanala.github.io/manu/

## Lighthouse

**Mobile Performance:** Pending measurement on the deployed site. Run Lighthouse against the live URL and replace this line with the verified score (target: 90+). Do not report an unverified score.

## Features

- Typed Product model and seven sample products
- Reusable ProductCard linked to /products/[id]
- Responsive CSS Grid catalog
- Product detail pages generated at build time
- Optimized hero image loading and responsive product images
- Friendly loading, error, and not-found states
- Static export for GitHub Pages

## Run locally

```bash
cd shipyard
npm install
npm run dev
```

Open http://localhost:3000.

To create the production static export:

```bash
npm run build
```

The exported site is written to `out/`.
