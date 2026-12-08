# ShipYard — Product Catalog

A small product-catalog storefront built with the Next.js App Router and TypeScript.

## Features
- Typed Product model and seven sample products
- Reusable ProductCard linked to /products/[id]
- Responsive CSS Grid catalog
- Dynamic product detail route with notFound() for unknown IDs
- generateStaticParams() for product detail pages
- Custom 404 page

## Run locally
```bash
cd shipyard
npm install
npm run dev
```

Open http://localhost:3000.
