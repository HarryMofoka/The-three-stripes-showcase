# The Three Stripes 3D Showcase (Next.js + Three.js)

<div style="display: flex; flex-direction: column; width: 100%; gap: 20px; align-items: center;"> 
  <img src="https://github.com/user-attachments/assets/1d49ff99-c1a9-4495-9a56-f9c4ec38e346" alt="Live Demo" style="width: 100%; height: auto; max-width: 100%; border-radius: 8px;" /> 
  <img src="https://github.com/user-attachments/assets/80a9dabc-71b7-48c9-a106-44e0f8748b34" alt="Main Model" style="width: 100%; height: auto; max-width: 100%; border-radius: 8px;" /> 
  <img src="https://github.com/user-attachments/assets/65c17bb5-a012-42c5-842e-f25c2a751f69" alt="All Models" style="width: 100%; height: auto; max-width: 100%; border-radius: 8px;" />
</div>

A polished, scroll-animated **3D landing page** built with Next.js, React Three Fiber, Three.js, and GSAP — designed for award-winning visual polish.

---

## 📚 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [What You'll Learn](#-what-youll-learn)
- [Assets](#-assets)
- [Contributing](#-contributing)

---

## ✨ Features

- 🔥 3D visuals powered by **React Three Fiber** and **Drei**
- 🎞️ Smooth scroll-based animations using **GSAP** and **ScrollTrigger**
- 🎨 Clean, responsive UI with **TailwindCSS v4**
- 🪞 Reflective floor surfaces with **MeshReflectorMaterial**
- 🎵 Background music with animated audio visualizer
- 🖼️ Stencil-masked section transitions for cinematic reveals
- 📱 Mobile-friendly carousel with responsive scaling
- 🚀 Built on **Next.js 16** with **Turbopack** for fast development

---

## 📁 Project Structure

```bash
app/
  ├── layout.tsx                    # Root layout (canvas + header + footer)
  ├── page.tsx                      # Home page (3-shirt selector)
  ├── globals.css                   # Global styles + Tailwind
  └── shirts/[slug]/page.tsx        # Dynamic shirt detail pages

components/
  ├── canvas/                       # 3D rendering layer
  │   ├── ViewCanvas.tsx            # R3F Canvas wrapper
  │   ├── Rig.tsx                   # Mouse-tracked camera parallax
  │   └── AssetsPreload.tsx         # Asset preloading for progress tracking
  ├── models/                       # 3D model components
  │   ├── MainStudioModel.tsx       # Home page 3-shirt studio scene
  │   ├── FirstWhiteModel.tsx       # White shirt detail (DJ studio)
  │   ├── FirstSportModel.tsx       # Sport shirt detail (skatepark)
  │   ├── FirstGrayModel.tsx        # Gray shirt detail (urban studio)
  │   ├── SecondModel.tsx           # Scrolling shirt + marquee text
  │   └── ThirdModel.tsx            # Reflective showroom + video + CTA
  ├── scene/                        # Scene composition
  │   ├── Scene.tsx                 # Multi-section 3D layout
  │   └── Masking.tsx               # Stencil mask for transitions
  └── ui/                           # 2D UI components
      ├── Header.tsx                # Logo + audio player
      ├── Footer.tsx                # Legal links
      ├── LoadingSkeleton.tsx       # Loading screen with progress bar
      ├── ScrollIndicator.tsx       # Scroll prompt animation
      ├── MusicStreamLine.tsx       # Audio player + visualizer bars
      └── Bars.tsx                  # Animated loading bars

lib/
  ├── constants/
  │   ├── colors.ts                 # Per-shirt color tokens
  │   └── textures.ts              # Centralized asset path registry
  ├── hooks/
  │   ├── useTextures.ts           # Texture loading hooks
  │   ├── useFirstAnimation.ts     # Shared section-1 scroll animation
  │   └── useMaterials.ts          # Memoized materials with auto-disposal
  └── utils/
      ├── materials.ts             # Material factory function
      ├── validation.ts            # Route slug validation
      └── patchThreeLoadingManager.ts  # Loading manager patch

public/
  ├── icons/                        # SVG icons (logo, arrows)
  ├── models/                       # GLB 3D models
  └── textures/                     # Baked textures, videos, cube maps
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 20.x
- npm, Yarn, or pnpm
- Basic familiarity with React / Three.js

### Installation

```bash
git clone https://github.com/HarryMofoka/The-three-stripes-showcase.git
cd The-three-stripes-showcase
npm install
```

### Development

```bash
npm run dev
```
Open http://localhost:3000.

### Production Build

```bash
npm run build
npm run start
```

---

## 🧠 What You'll Learn

This repo demonstrates how to blend modern UI and immersive 3D in a production-grade, high-performance web experience. If you're aiming to:

- Build portfolio-level interactive websites
- Level up in React + Three.js
- Learn real-world optimizations (preload, lazy load, smooth transitions)
- Understand scalable file structure and clean code

…then this is a solid starting point.

-
---

## 📖 Contributing

Contributions are welcome! If you spot a bug, want to add a new feature, or improve documentation:

1. Fork the repo
2. Create a branch `feature/your-feature` or `fix/issue-name`
3. Make your changes & test
4. Submit a Pull Request

Please keep PRs focused, include tests or screenshots when possible, and describe your change.
