# The Three Stripes — Interactive 3D Apparel Showcase

An interactive 3D apparel showcase built with **Next.js 16**, **React Three Fiber**, **Three.js**, **GSAP ScrollTrigger**, and **Tailwind CSS v4**.

## Features
- **3D Studio & Scroll-Driven Product Showcases:** Explore three statically generated shirt editions (`white`, `sport`, `gray`) with stencil mask reveals, reflective showroom floors, and deterministic mobile carousel controls.
- **Typed Product Catalog & Bag Drawer:** Select sizes, add items to a persistent local shopping bag (`localStorage`), or open the configurable storefront URL (`NEXT_PUBLIC_STOREFRONT_URL`).
- **WebGL Resilience & Performance:** Route-scoped asset preloading, GPU texture/material disposal on unmount, `WebGLErrorBoundary` + `webglcontextlost` recovery, and immutable cache headers for `/models/*` and `/textures/*`.
- **Accessibility & Security:** Semantic navigation links and modal legal dialogs, `prefers-reduced-motion` support, CSP + HSTS security headers, automated tests (`node:test`), and GitHub Actions CI.

## Quick Start
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Scripts
- `npm run dev` — Start local development server (Turbopack)
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm test` — Run automated regression tests (`node --test tests/showcase.test.mjs`)
- `npm run build` — Build production bundle

## Trademark & Educational Notice
This project is an educational/portfolio 3D web showcase. Any Adidas or Foot Locker trademarks, logos, and product likenesses remain the property of their respective owners.

## Documentation
- [Architecture Guide](docs/ARCHITECTURE.md)
- [MIT License](LICENSE)
