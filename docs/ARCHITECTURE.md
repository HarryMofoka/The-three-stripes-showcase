# Architecture — The Three Stripes 3D Showcase

## Stack
- **Framework:** Next.js 16 (App Router + SSG `generateStaticParams`), React 19, TypeScript
- **3D Engine:** Three.js + React Three Fiber + Drei (`<View.Port>`, `useGLTF`, `useMask`, `MeshReflectorMaterial`)
- **Animations:** GSAP + ScrollTrigger with `prefers-reduced-motion` awareness

## Key Architectural Decisions
- **Persistent WebGL Canvas (`components/canvas/ViewCanvas.tsx`):** Wrapped in `WebGLErrorBoundary` with `webglcontextlost` recovery and route-scoped asset preloading (`AssetsPreload.tsx`).
- **SSG Product Routes (`app/shirts/[slug]/page.tsx`):** Server Component exporting `generateStaticParams` and `generateMetadata`, delegating interactive WebGL scenes to `ShirtDetailClient.tsx`.
- **Product Data & Bag UX (`lib/constants/catalog.ts`, `components/ui/ProductDrawer.tsx`):** Typed product catalog with size selector, local bag persistence (`localStorage`), and configurable external storefront URL (`NEXT_PUBLIC_STOREFRONT_URL`).
- **GPU Lifecycle Management:** `useShirtEnvCube` disposes `THREE.CubeTexture` and `SecondModel` disposes manually created `MeshBasicMaterial` instances on unmount.
